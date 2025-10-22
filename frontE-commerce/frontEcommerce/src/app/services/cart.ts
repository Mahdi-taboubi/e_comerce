// src/app/services/cart.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Auth } from './auth';

@Injectable({ providedIn: 'root' })
export class CartService {
  baseUrl = 'http://127.0.0.1:8000/api/products/';

  constructor(private http: HttpClient, private auth: Auth) {}

  getCart(guest_id?: string): Observable<any> {
    const params = guest_id ? { guest_id } : {};
    return this.http.get(`${this.baseUrl}cart/`, { params });
  }

  addToCart(product_id: number, quantity = 1, guest_id?: string): Observable<any> {
    return this.http.post(`${this.baseUrl}cart/add/`, { product_id, quantity, guest_id });
  }

  updateCartItem(item_id: number, quantity: number, guest_id?: string) {
    return this.http.put(`${this.baseUrl}cart/items/${item_id}/`, { quantity, guest_id });
  }

  deleteCartItem(item_id: number, guest_id?: string) {
    return this.http.delete(`${this.baseUrl}cart/items/${item_id}/`, { params: { guest_id } });
  }
}
