import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonButtons, 
  IonButton, 
  IonIcon,
  IonBadge
} from '@ionic/angular/standalone';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { addIcons } from 'ionicons';
import { person, cart, logOut, personAdd } from 'ionicons/icons';

import { Auth, User } from '../../services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonButtons, 
    IonButton, 
    IonIcon,
    IonBadge,
    RouterLink
  ],
  template: `
    <ion-header [translucent]="true">
      <ion-toolbar color="primary">
        <ion-title routerLink="/home" style="cursor: pointer">
          🛍️ MyEcommerce
        </ion-title>

        <ion-buttons slot="end">
          <!-- Non connecté -->
          <ng-container *ngIf="!isAuthenticated">
            <ion-button routerLink="/login" fill="clear">
              <ion-icon slot="start" name="person"></ion-icon>
              Connexion
            </ion-button>
            
            <ion-button routerLink="/register" fill="solid" color="secondary">
              <ion-icon slot="start" name="person-add"></ion-icon>
              Inscription
            </ion-button>
          </ng-container>

          <!-- Connecté -->
          <ng-container *ngIf="isAuthenticated">
            <ion-button fill="clear" class="user-info">
              <ion-icon slot="start" name="person"></ion-icon>
              {{ user?.username }}
            </ion-button>
            
            <ion-button fill="clear" (click)="logout()">
              <ion-icon slot="start" name="log-out"></ion-icon>
              Déconnexion
            </ion-button>
          </ng-container>

          <!-- Panier (toujours visible) -->
          <ion-button routerLink="/cart" fill="clear" class="cart-button">
            <ion-icon slot="icon-only" name="cart"></ion-icon>
            <ion-badge *ngIf="cartItemsCount > 0" color="danger" class="cart-badge">
              {{ cartItemsCount }}
            </ion-badge>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
  `,
  styles: [`
    .cart-button {
      position: relative;
    }
    .cart-badge {
      position: absolute;
      top: 8px;
      right: 8px;
      font-size: 10px;
      min-width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .user-info {
      font-weight: 500;
    }
  `]
})
export class HeaderComponent implements OnInit, OnDestroy {
  isAuthenticated = false;
  user: User | null = null;
  cartItemsCount = 0;

  private userSubscription!: Subscription;

  constructor(
    private authService: Auth,
    private router: Router
  ) {
    addIcons({ person, cart, logOut, personAdd });
  }

  ngOnInit() {
    this.checkAuthStatus();
    this.loadCartCount();
    
    // S'abonner aux changements d'utilisateur
    this.userSubscription = this.authService.currentUser$.subscribe(user => {
      this.user = user;
      this.isAuthenticated = !!user;
    });

    // Écouter les mises à jour du panier
    window.addEventListener('cartUpdated', this.loadCartCount.bind(this));
  }

  ngOnDestroy() {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
    window.removeEventListener('cartUpdated', this.loadCartCount.bind(this));
  }

  checkAuthStatus() {
    this.isAuthenticated = this.authService.isLoggedIn();
    this.user = this.authService.getUser();
  }

  loadCartCount() {
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      this.cartItemsCount = cart.reduce((total: number, item: any) => total + item.quantity, 0);
    } catch {
      this.cartItemsCount = 0;
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/home']);
  }
}