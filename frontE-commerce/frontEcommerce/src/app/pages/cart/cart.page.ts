import { Component, OnInit } from '@angular/core';
import { IonicModule, ToastController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from 'src/app/components/footer/footer.component';
import { trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [ 
    IonicModule,
    CommonModule, 
    RouterModule,
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
})
export class CartPage implements OnInit {
  cartItems: any[] = [];
  total: number = 0;
  trashIcon = trashOutline; // icône corbeille

  constructor(
    private toastCtrl: ToastController,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.loadCart();
    window.addEventListener('cartUpdated', () => this.loadCart());
  }

  loadCart() {
    const cart = localStorage.getItem('cart');
    this.cartItems = cart ? JSON.parse(cart) : [];
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  increaseQuantity(item: any) {
    item.quantity++;
    this.saveCart();
  }

  decreaseQuantity(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.saveCart();
    }
  }

  async removeItem(item: any) {
    const alert = await this.alertCtrl.create({
      header: 'Supprimer',
      message: `Voulez-vous retirer "${item.name}" du panier ?`,
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Oui',
          handler: () => {
            this.cartItems = this.cartItems.filter(i => i.id !== item.id);
            this.saveCart();
            this.showToast('Produit retiré du panier 🗑️');
          },
        },
      ],
    });
    await alert.present();
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    this.calculateTotal();
  }

  async checkout() {
    const alert = await this.alertCtrl.create({
      header: 'Confirmation',
      message: `Voulez-vous confirmer votre commande d’un total de ${this.total.toFixed(2)} € ?`,
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Confirmer',
          handler: async () => {
            this.cartItems = [];
            localStorage.removeItem('cart');
            this.total = 0;
            this.showToast('Commande confirmée ✅');
          },
        },
      ],
    });
    await alert.present();
  }

  async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      position: 'top',
    });
    await toast.present();
  }
}
