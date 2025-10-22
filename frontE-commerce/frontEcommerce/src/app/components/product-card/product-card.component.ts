import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  // Produit reçu depuis la page parent
  @Input() product: any;

  // Événements envoyés vers la page parent (ex: pour ajouter au panier)
  @Output() addToCart = new EventEmitter<any>();
  @Output() viewDetails = new EventEmitter<any>();

  onAddToCart() {
    this.addToCart.emit(this.product);
  }

  onViewDetails() {
    this.viewDetails.emit(this.product);
  }
}
