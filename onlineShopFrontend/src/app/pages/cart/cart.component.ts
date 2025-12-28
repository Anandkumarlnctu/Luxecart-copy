import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { ProductService } from '../../services/product.service';
import { forkJoin, of } from 'rxjs';
import { switchMap, catchError, finalize } from 'rxjs/operators';

@Component({
    selector: 'app-cart',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './cart.component.html',
    styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
    cartItems: any[] = [];
    userId: number | null = null;
    loading = true;
    totalPrice = 0;

    constructor(
        private cartService: CartService,
        private authService: AuthService,
        private productService: ProductService,
        private router: Router,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit() {
        this.loading = true;
        this.authService.getProfile().pipe(
            switchMap((profile: any) => {
                if (profile && profile.id) {
                    this.userId = profile.id;
                    return this.cartService.getActiveCart(this.userId as number);
                }
                return of([]);
            }),
            switchMap((items: CartItem[]) => {
                if (items.length === 0) return of([]);
                this.cartItems = items;
                return this.productService.getAllProducts();
            }),
            catchError(err => {
                console.error('Cart initialization failed', err);
                return of([]);
            }),
            finalize(() => {
                this.loading = false;
                this.calculateTotal();
                this.cdr.detectChanges();
            })
        ).subscribe(products => {
            if (products && products.length > 0) {
                this.cartItems.forEach(item => {
                    const product = (products as any[]).find(p => p.id === item.productId);
                    if (product) {
                        item.productName = product.name;
                        item.productImage = product.imageUrl || this.getImageByCategory(product.category);
                    }
                });
            }
            this.cdr.detectChanges();
        });
    }

    getImageByCategory(category: any): string {
        const catName = (typeof category === 'string' ? category : category?.name || '').toLowerCase();
        if (catName.includes('electronic')) return 'images/electronics.png';
        if (catName.includes('fashion') || catName.includes('cloth')) return 'images/fashion.png';
        if (catName.includes('foot') || catName.includes('shoe')) return 'images/footwear.png';
        if (catName.includes('food')) return 'images/food.png';
        if (catName.includes('watch')) return 'images/product-watch.png';
        return 'images/electronics.png';
    }

    calculateTotal() {
        this.totalPrice = this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const totalItems = this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
        this.cartService.updateCount(totalItems);
        this.cdr.detectChanges();
    }

    updateQuantity(item: any, change: number) {
        const newQty = item.quantity + change;
        if (newQty < 1 || item.isUpdating) return;

        item.isUpdating = true;
        this.cdr.detectChanges();

        this.cartService.updateItem(item.id, { ...item, quantity: newQty } as CartItem).subscribe({
            next: (updated) => {
                // Update specific item in array and trigger change detection
                this.cartItems = this.cartItems.map(i =>
                    i.id === item.id ? { ...i, quantity: updated.quantity, isUpdating: false } : i
                );
                this.calculateTotal();
            },
            error: (err) => {
                console.error('Failed to update quantity', err);
                item.isUpdating = false;
                this.cdr.detectChanges();
                alert('Failed to update quantity');
            }
        });
    }

    removeItem(item: any) {
        if (!item.id || item.isRemoving || !confirm('Remove this item?')) return;

        item.isRemoving = true;
        this.cdr.detectChanges();

        this.cartService.removeItem(item.id).subscribe({
            next: () => {
                this.cartItems = this.cartItems.filter(i => i.id !== item.id);
                this.calculateTotal();
            },
            error: (err) => {
                console.error('Failed to remove item', err);
                item.isRemoving = false;
                this.cdr.detectChanges();
                alert('Failed to remove item');
            }
        });
    }

    clearCart() {
        if (!this.userId || !confirm('Are you sure you want to clear your entire cart?')) return;

        this.loading = true;
        this.cartService.clearCart(this.userId).subscribe({
            next: () => {
                this.cartItems = [];
                this.calculateTotal();
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error('Failed to clear cart', err);
                this.loading = false;
                this.cdr.detectChanges();
                alert('Failed to clear cart');
            }
        });
    }

    checkout() {
        if (!this.cartItems.length) return;
            this.router.navigate(['/order']);
    }
}
