import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';

export interface CartItem {
    id?: number;
    userId: number;
    productId: number;
    quantity: number;
    price: number;
    discount: number;
    savedForLater?: boolean;
    // Optional details for UI display (fetched from product service conceptually or joined)
    productName?: string;
    productImage?: string;
    isUpdating?: boolean; // UI state
    isRemoving?: boolean; // UI state
}

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private baseUrl = 'http://localhost:8084/cart';
    private cartCountSubject = new BehaviorSubject<number>(0);
    public cartCount$ = this.cartCountSubject.asObservable();

    constructor(private http: HttpClient) { }

    updateCount(count: number) {
        this.cartCountSubject.next(count);
    }

    getActiveCart(userId: number): Observable<CartItem[]> {
        return this.http.get<CartItem[]>(`${this.baseUrl}/${userId}`).pipe(
            tap(items => this.updateCount(items.reduce((sum, item) => sum + item.quantity, 0)))
        );
    }

    addToCart(item: CartItem): Observable<CartItem> {
        return this.http.post<CartItem>(`${this.baseUrl}/add`, item).pipe(
            tap(() => this.cartCountSubject.next(this.cartCountSubject.value + 1))
        );
    }

    updateItem(itemId: number, changes: CartItem): Observable<CartItem> {
        return this.http.put<CartItem>(`${this.baseUrl}/items/${itemId}`, changes);
        // Note: Count update handled in component usually after response for precision
    }

    removeItem(itemId: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/items/${itemId}`);
    }

    clearCart(userId: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${userId}`).pipe(
            tap(() => this.cartCountSubject.next(0))
        );
    }
}
