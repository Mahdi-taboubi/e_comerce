import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './cart-item.component.html',
  styleUrls: ['./cart-item.component.scss']
})
export class CartItemComponent {
  @Input() item: any; // Données d'un élément du panier (product, quantity, subtotal)
  @Output() updateQuantity = new EventEmitter<any>();
  @Output() removeItem = new EventEmitter<number>();

  increaseQuantity() {
    const newQuantity = this.item.quantity + 1;
    this.updateQuantity.emit({ id: this.item.id, quantity: newQuantity });
  }

  decreaseQuantity() {
    if (this.item.quantity > 1) {
      const newQuantity = this.item.quantity - 1;
      this.updateQuantity.emit({ id: this.item.id, quantity: newQuantity });
    }
  }

  deleteItem() {
    this.removeItem.emit(this.item.id);
  }
}
