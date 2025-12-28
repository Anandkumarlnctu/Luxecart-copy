import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormArray, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { PaymentService } from '../../services/payment.service';
import { AuthService } from '../../services/auth.service';
import { ProductService } from '../../services/product.service';

declare var Razorpay: any;

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './order.html',
  styleUrls: ['./order.css']
})
export class OrderComponent implements OnInit {

  orderForm!: FormGroup;
  userId!: number;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private paymentService: PaymentService,
    private authService: AuthService,
    private productService: ProductService, // Injected ProductService
    private router: Router
  ) { }

  ngOnInit(): void {
    this.orderForm = this.fb.group({
      userId: [null, Validators.required],
      items: this.fb.array([])
    });
    this.loadUserAndCart();
  }

  get items(): FormArray {
    return this.orderForm.get('items') as FormArray;
  }

  removeItem(index: number) {
    this.items.removeAt(index);
  }

  loadUserAndCart() {
    this.authService.getProfile().subscribe(profile => {
      if (!profile?.id) {
        this.router.navigate(['/login']);
        return;
      }
      this.userId = profile.id;
      this.orderForm.patchValue({ userId: this.userId });

      // Load products first to get images, then cart items
      this.loadProductsAndCart();
    });
  }

  loadProductsAndCart() {
    // 1. Fetch all products
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        // 2. Fetch cart items
        this.cartService.getActiveCart(this.userId).subscribe({
          next: (cartItems) => {
            if (!cartItems.length) {
              alert('Cart is empty');
              this.router.navigate(['/cart']);
              return;
            }

            cartItems.forEach(item => {
              // 3. Find matching product to get image & details
              const product = products.find(p => p.id === item.productId);

              // Use product image or fallback
              const img = product?.imageUrl || 'assets/placeholder.png';

              this.items.push(
                this.fb.group({
                  productId: [item.productId],
                  productName: [item.productName || product?.name || 'Product'],
                  productImage: [img],
                  price: [item.price],
                  quantity: [item.quantity, Validators.min(1)]
                })
              );
            });
          }
        });
      },
      error: () => console.error('Failed to load products')
    });
  }

  getTotalAmount(): number {
    return this.items.controls.reduce((total, item) => {
      const price = item.get('price')?.value || 0;
      const quantity = item.get('quantity')?.value || 0;
      return total + price * quantity;
    }, 0);
  }

  submit() {
    if (this.orderForm.invalid) return;
    this.loading = true;

    // Sanitize payload: Only send what backend expects
    const orderRequest = {
      userId: Number(this.userId),
      items: this.orderForm.value.items.map((item: any) => ({
        productId: Number(item.productId),
        quantity: Number(item.quantity)
      }))
    };

    this.orderService.createOrder(orderRequest).subscribe({
      next: res => {
        this.loading = false;
        this.openRazorpay(res);
      },
      error: (err) => {
        this.loading = false;
        // Show specific error if available
        const msg = err.error?.message || 'Order failed';
        alert(msg);
      }
    });
  }

  openRazorpay(orderResponse: any) {
    const options = {
      key: 'rzp_test_HX8no9EuxOuyNG',
      amount: orderResponse.amount,
      currency: 'INR',
      order_id: orderResponse.razorpayOrderId,
      handler: (response: any) => {
        this.paymentService.paymentSuccess({
          razorpayOrderId: response.razorpay_order_id,
          razorpayPaymentId: response.razorpay_payment_id,
          razorpaySignature: response.razorpay_signature
        }).subscribe(() => {
          this.cartService.clearCart(this.userId).subscribe();
          this.router.navigate(['/orders']);
        });
      }
    };
    new Razorpay(options).open();
  }
}