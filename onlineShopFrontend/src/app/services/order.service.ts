import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../../Order'; 
import { OrderRequest } from '../../OrderRequest';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private baseUrl = 'http://localhost:8085/orders';

  constructor(private http: HttpClient) {}

  createOrder(orderRequest: OrderRequest): Observable<Order> {
    return this.http.post<Order>(`${this.baseUrl}`, orderRequest);
  }

  getOrder(orderId: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/${orderId}`);
  }

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}`);
  }

  updateOrderStatus(orderId: number, status: string, paymentId?: string): Observable<Order> {
    let url = `${this.baseUrl}/${orderId}/status?status=${status}`;
    if (paymentId) {
      url += `&paymentId=${paymentId}`;
    }
    return this.http.put<Order>(url, {});
  }
}
