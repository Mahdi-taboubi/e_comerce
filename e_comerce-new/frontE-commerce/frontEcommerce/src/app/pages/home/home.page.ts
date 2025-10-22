import { Component, OnInit , ViewChild, ElementRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicSlides } from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from 'src/app/components/footer/footer.component';
import { 
  IonContent, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent,
  IonCardSubtitle,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonSpinner,
  IonIcon,
  IonFooter,
  IonChip,
  

} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { cart, star, heart,logoFacebook, logoWhatsapp, logoInstagram, happyOutline,cashOutline,rocketOutline} from 'ionicons/icons';

// ✅ IMPORTEZ LE SERVICE PRODUIT
import { ProductService, Product } from '../../services/product';

interface HomeProduct {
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
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, 
    IonFooter,
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardContent,
    IonCardSubtitle,
    IonButton,
    IonGrid,
    IonRow,
    IonCol,
    IonSpinner,
    IonIcon,
    IonChip,
    RouterLink,
    HeaderComponent,
    FooterComponent,
  ],
})
export class HomePage implements OnInit {
  @ViewChild('carousel', { read: ElementRef }) carousel!: ElementRef<HTMLDivElement>;

  products: HomeProduct[] = [];
  featuredProducts: HomeProduct[] = [];
  isLoading = true;
  categories = ['Tous', 'Électronique', 'Vêtements', 'Maison', 'Sport'];

  scrollCarousel(direction: number) {
    if (!this.carousel) return;
    const width = this.carousel.nativeElement.clientWidth;
    this.carousel.nativeElement.scrollBy({ left: direction * width, behavior: 'smooth' });
  }

 

  // ✅ INJECTEZ LE SERVICE PRODUIT
  constructor(private productService: ProductService) {
    addIcons({ cart, star, heart, logoFacebook, logoWhatsapp, logoInstagram,happyOutline,cashOutline,rocketOutline });
  }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading = true;
    
    // ✅ UTILISEZ L'API RÉELLE AU LIEU DES DONNÉES MOCKÉES
    this.productService.getProducts().subscribe({
      next: (apiProducts: Product[]) => {
        console.log('📦 Produits chargés depuis l\'API:', apiProducts);
        
        // ✅ CONVERTIR LES PRODUITS API VERS LE FORMAT HOME
        this.products = apiProducts.map(product => this.mapToHomeProduct(product));
        
        // ✅ LES PRODUITS EN VEDETTE SONT LES 4 PREMIERS
        this.featuredProducts = this.products.slice(0, 4);

        //renvoyer les produits les plus noté 
        // tri décroissant par note
        this.featuredProducts = [...this.products]
          .sort((a, b) => b.rating - a.rating) 
          .slice(0, 10);
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('❌ Erreur lors du chargement des produits:', error);
        
        // ✅ FALLBACK: UTILISER LES DONNÉES MOCKÉES EN CAS D'ERREUR
        this.loadMockProducts();
        this.isLoading = false;
      }
    });
  }

  // ✅ MÉTHODE POUR CONVERTIR UN PRODUIT API EN PRODUIT HOME
  private mapToHomeProduct(product: Product): HomeProduct {
    return {
      id: product.id,
      name: product.name,
      price: parseFloat(product.price.toString()), // Assurer que c'est un number
      description: product.description,
      image: this.productService.getImageUrl(product.image), // ✅ UTILISER L'URL CORRECTE
      category: product.category_name || 'Non catégorisé', // ✅ NOM DE CATÉGORIE
      rating: this.getRandomRating(), // Note aléatoire pour l'exemple
      inStock: product.stock > 0 // ✅ VÉRIFIER LE STOCK RÉEL
    };
  }

  // ✅ MÉTHODE FALLBACK POUR LES DONNÉES MOCKÉES
  private loadMockProducts() {
    this.products = [
      {
        id: 1,
        name: 'Smartphone Android',
        price: 299.99,
        description: 'Smartphone Android avec écran 6.5" et triple caméra',
        image: 'https://via.placeholder.com/300x200/4A90E2/FFFFFF?text=Smartphone',
        category: 'Électronique',
        rating: 4.5,
        inStock: true
      },
      {
        id: 2,
        name: 'T-Shirt Cotton',
        price: 24.99,
        description: 'T-shirt 100% cotton, confortable et respirant',
        image: 'https://via.placeholder.com/300x200/50E3C2/FFFFFF?text=T-Shirt',
        category: 'Vêtements',
        rating: 4.2,
        inStock: true
      },
      {
        id: 3,
        name: 'Casque Audio Bluetooth',
        price: 89.99,
        description: 'Casque sans fil avec réduction de bruit active',
        image: 'https://via.placeholder.com/300x200/9013FE/FFFFFF?text=Casque',
        category: 'Électronique',
        rating: 4.7,
        inStock: true
      },
      {
        id: 4,
        name: 'Livre de Cuisine',
        price: 19.99,
        description: 'Recettes gourmandes pour tous les jours',
        image: 'https://via.placeholder.com/300x200/BD10E0/FFFFFF?text=Livre',
        category: 'Maison',
        rating: 4.0,
        inStock: true
      }
    ];
    
    this.featuredProducts = this.products.slice(0, 2);
  }

  // ✅ GÉNÉRER UNE NOTE ALÉATOIRE POUR L'EXEMPLE
  private getRandomRating(): number {
    return Math.floor(Math.random() * 2) + 2; // Note entre 2 et 5
  }

  addToCart(product: HomeProduct) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find((item: any) => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Mettre à jour le compteur du panier
    const event = new CustomEvent('cartUpdated');
    window.dispatchEvent(event);

    console.log('🛒 Produit ajouté au panier:', product.name);
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i + 1);
  }
}