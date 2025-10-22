import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle,
  IonCardSubtitle, IonCardContent, IonButton, IonSpinner, IonIcon, IonChip
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { FooterComponent } from 'src/app/components/footer/footer.component';
import { ProductService, Product } from '../../services/product';
import { CategoryService, Category } from '../../services/category';
import { addIcons } from 'ionicons';
import { cart, heart, star } from 'ionicons/icons';

interface ShopProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  rating: number;
  inStock: boolean;
}

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle,
    IonCardSubtitle, IonCardContent, IonButton, IonSpinner, IonIcon, IonChip,
    HeaderComponent, FooterComponent
  ],
})
export class ShopPage implements OnInit {
  products: ShopProduct[] = [];
  filteredProducts: ShopProduct[] = [];
  categories: Category[] = [];
  selectedCategory: string = 'Tous';
  isLoading = true;

  constructor(
    private router: Router,
    private productService: ProductService,
    private categoryService: CategoryService
  ) {
    addIcons({ cart, heart, star });
  }

  ngOnInit() {
    this.loadCategories();
    this.loadProducts();
  }

  // 🔹 Charger toutes les catégories
  loadCategories() {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = [{ id: 0, name: 'Tous' }, ...data];
      },
      error: (err) => console.error('Erreur chargement catégories', err)
    });
  }

  // 🔹 Charger tous les produits
  loadProducts() {
    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (apiProducts: Product[]) => {
        this.products = apiProducts.map(p => ({
          id: p.id,
          name: p.name,
          price: +p.price,
          description: p.description,
          image: this.productService.getImageUrl(p.image),
          category: p.category_name || 'Non catégorisé',
          rating: Math.floor(Math.random() * 3) + 3, // 3 à 5 étoiles
          inStock: p.stock > 0
        }));
        this.filteredProducts = this.products;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('❌ Erreur chargement produits:', error);
        this.isLoading = false;
      }
    });
  }

  // 🔹 Filtrer par catégorie
  filterByCategory(categoryName: string) {
    this.selectedCategory = categoryName;
    this.isLoading = true;

    if (categoryName === 'Tous') {
      this.filteredProducts = this.products;
      this.isLoading = false;
      return;
    }

    this.productService.getProductsByCategoryName(categoryName).subscribe({
      next: (data: Product[]) => {
        this.filteredProducts = data.map(p => ({
          id: p.id,
          name: p.name,
          price: +p.price,
          description: p.description,
          image: this.productService.getImageUrl(p.image),
          category: p.category_name || 'Non catégorisé',
          rating: Math.floor(Math.random() * 3) + 3,
          inStock: p.stock > 0
        }));
        this.isLoading = false;
      },
      error: (err) => {
        console.error('❌ Error filtering products', err);
        this.isLoading = false;
      }
    });
  }

  // 🔹 Ajouter au panier
  addToCart(product: ShopProduct) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find((item: any) => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('cartUpdated'));
    console.log('🛒 Produit ajouté:', product.name);
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i + 1);
  }

  goToProductDetail(productId: number) {
  this.router.navigate(['/product', productId]);
}
}
