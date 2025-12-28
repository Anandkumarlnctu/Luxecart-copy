import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private PAYMENT_API = 'http://localhost:8083/payments';

  constructor(private http: HttpClient) {}

  createPayment(orderId: number, amount: number): Observable<any> {
    return this.http.post(`${this.PAYMENT_API}/create`, {
      orderId,
      amount
    });
  }

  paymentCancelled(payload: any) {
  return this.http.post(
    'http://localhost:8083/payments/cancel',
    payload
  );
}

  paymentSuccess(payload: any): Observable<void> {
    return this.http.put<void>(`${this.PAYMENT_API}/success`, null, {
      params: payload
    });
  }
}