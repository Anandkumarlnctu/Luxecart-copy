import { Component, Input } from '@angular/core';
import { PaymentService } from '../../services/payment.service';

declare var Razorpay: any;

@Component({
  selector: 'app-payment',
  templateUrl: './payment.html'
})
export class PaymentComponent {

  // @Input() orderId!: number;
  // @Input() amount!: number;

  orderId = 123;
  amount = 499;

  constructor(private paymentService: PaymentService) {}

  pay() {
    this.paymentService.createPayment(this.orderId, this.amount).subscribe({
      next: (response) => {
        const options = {
          key: 'rzp_test_HX8no9EuxOuyNG',
          amount: response.amount * 100,
          currency: 'INR',
          order_id: response.razorpayOrderId,

          handler: (res: any) => this.verifyPayment(res)
        };

        new Razorpay(options).open();
      }
    });
  }

  private verifyPayment(response: any) {
    const payload = {
      razorpayOrderId: response.razorpay_order_id,
      razorpayPaymentId: response.razorpay_payment_id,
      razorpaySignature: response.razorpay_signature
    };

    this.paymentService.paymentSuccess(payload).subscribe({
      next: () => alert('Payment successful'),
      error: () => alert('Payment failed')
    });
  }
}