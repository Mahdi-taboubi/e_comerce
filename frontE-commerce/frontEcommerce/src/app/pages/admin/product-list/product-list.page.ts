// product-list.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonCardSubtitle,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonChip,
  IonAlert,
  IonSpinner,
  IonItem,
  IonLabel,
  IonThumbnail,
  IonBadge,
  IonSearchbar,
  IonToast,
  IonButtons // ✅ AJOUTER ION-BUTTONS
} from '@ionic/angular/standalone';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { 
  add, 
  create, 
  trash, 
  eye, 
  bag, 
  alertCircle,
  search,
  checkmarkCircle,
  closeCircle,
  arrowBack,
  refresh // ✅ AJOUTER REFRESH ICON
} from 'ionicons/icons';

import { HeaderComponent } from '../../../components/header/header.component';
import { ProductService, Product, Category } from '../../../services/product';
import { Auth } from '../../../services/auth';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonCardSubtitle,
    IonButton,
    IonGrid,
    IonRow,
    IonCol,
    IonIcon,
    IonChip,
    IonAlert,
    IonSpinner,
    IonItem,
    IonLabel,
    IonThumbnail,
    IonBadge,
    IonSearchbar,
    IonToast,
    IonButtons, // ✅ AJOUTER DANS LES IMPORTS
    RouterLink,
    HeaderComponent
  ],
  templateUrl: './product-list.page.html',
  styleUrls: ['./product-list.page.scss']
})
export class ProductListPage implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: Category[] = [];
  isLoading = true;
  searchTerm = '';
  
  // Gestion des alertes et notifications
  deleteProductId: number | null = null;
  deleteProductName: string = '';
  showToast = false;
  toastMessage = '';
  toastColor = 'success';
  
  alertButtons = [
    {
      text: 'Annuler',
      role: 'cancel',
    },
    {
      text: 'Supprimer',
      role: 'confirm',
    },
  ];

  // Propriétés calculées pour les statistiques
  get totalProducts(): number {
    return this.products.length;
  }

  get inStockProducts(): number {
    return this.products.filter(p => p.stock > 0).length;
  }

  get lowStockProducts(): number {
    return this.products.filter(p => p.stock > 0 && p.stock < 10).length;
  }

  get outOfStockProducts(): number {
    return this.products.filter(p => p.stock === 0).length;
  }

  constructor(
    private productService: ProductService,
    private auth: Auth,
    private router: Router
  ) {
    addIcons({ 
      add, create, trash, eye, bag, alertCircle, search,
      checkmarkCircle, closeCircle, arrowBack, refresh
    });
  }

  ngOnInit() {
    console.log('🔄 Initializing ProductListPage...');
    this.verifyAuthentication();
    this.loadCategories();
    this.loadProducts();
  }

  private verifyAuthentication() {
    const user = this.auth.getUser();
    const token = this.auth.getToken();
    
    console.log('👤 Current User:', user);
    console.log('🔐 Is Admin:', this.auth.isAdmin());
    console.log('🔑 Token exists:', !!token);
    
    if (!token) {
      console.error('❌ No token found, redirecting to login');
      this.showErrorToast('Veuillez vous connecter');
      setTimeout(() => this.router.navigate(['/login']), 2000);
      return;
    }
    
    if (!this.auth.isAdmin()) {
      console.error('❌ User is not admin, redirecting to home');
      this.showErrorToast('Accès réservé aux administrateurs');
      setTimeout(() => this.router.navigate(['/home']), 2000);
      return;
    }
  }

  loadCategories() {
    console.log('📋 Loading categories...');
    this.productService.getCategories().subscribe({
      next: (categories) => {
        console.log('✅ Categories loaded:', categories);
        this.categories = categories;
      },
      error: (error) => {
        console.error('❌ Error loading categories:', error);
        this.showErrorToast('Erreur lors du chargement des catégories');
      }
    });
  }

  loadProducts() {
    console.log('📦 Loading products...');
    this.isLoading = true;
    
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        console.log('✅ Products loaded successfully:', products);
        console.log('📊 Number of products:', products.length);
        
        this.products = products;
        this.filteredProducts = products;
        this.isLoading = false;
        
        if (products.length === 0) {
          this.showInfoToast('Aucun produit trouvé. Créez votre premier produit !');
        }
      },
      error: (error) => {
        console.error('❌ Error loading products:', error);
        this.isLoading = false;
        
        // Fallback avec données mockées pour tester l'interface
        this.loadMockProducts();
        this.showErrorToast('Erreur de chargement. Affichage des données de test.');
      }
    });
  }

  // Fallback avec données mockées
  private loadMockProducts() {
    console.log('🔄 Loading mock products for testing...');
    
    this.products = [
      {
        id: 1,
        name: 'Smartphone Android Premium',
        description: 'Smartphone haut de gamme avec écran AMOLED 6.7" et appareil photo professionnel',
        price: 799.99,
        image: 'https://via.placeholder.com/300x200/4A90E2/FFFFFF?text=Smartphone+Pro',
        category: 1,
        category_name: 'Électronique',
        stock: 25,
        created_at: '2024-01-15T10:30:00Z',
        updated_at: '2024-01-15T10:30:00Z'
      },
      {
        id: 2,
        name: 'T-Shirt Cotton Bio',
        description: 'T-shirt 100% cotton biologique, confortable et respectueux de l\'environnement',
        price: 29.99,
        image: 'https://via.placeholder.com/300x200/50E3C2/FFFFFF?text=T-Shirt+Bio',
        category: 2,
        category_name: 'Vêtements',
        stock: 3,
        created_at: '2024-01-16T14:20:00Z',
        updated_at: '2024-01-16T14:20:00Z'
      },
      {
        id: 3,
        name: 'Casque Audio Sans Fil',
        description: 'Casque Bluetooth avec réduction de bruit active et autonomie de 30 heures',
        price: 149.99,
        image: 'https://via.placeholder.com/300x200/9013FE/FFFFFF?text=Casque+Pro',
        category: 1,
        category_name: 'Électronique',
        stock: 0,
        created_at: '2024-01-17T09:15:00Z',
        updated_at: '2024-01-17T09:15:00Z'
      },
      {
        id: 4,
        name: 'Livre de Cuisine Gastronomique',
        description: 'Recettes exclusives de grands chefs avec techniques avancées et photos magnifiques',
        price: 45.99,
        image: 'https://via.placeholder.com/300x200/BD10E0/FFFFFF?text=Livre+Gastro',
        category: 3,
        category_name: 'Livres',
        stock: 12,
        created_at: '2024-01-18T16:45:00Z',
        updated_at: '2024-01-18T16:45:00Z'
      }
    ];
    
    this.filteredProducts = this.products;
  }

  getCategoryName(categoryId: number): string {
    const category = this.categories.find(cat => cat.id === categoryId);
    return category ? category.name : `Catégorie #${categoryId}`;
  }

  searchProducts(event: any) {
    const term = event.target.value.toLowerCase();
    this.searchTerm = term;
    
    if (!term) {
      this.filteredProducts = this.products;
      return;
    }

    this.filteredProducts = this.products.filter(product => 
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term) ||
      this.getCategoryName(product.category).toLowerCase().includes(term)
    );
  }

  confirmDelete(productId: number, productName: string = 'ce produit') {
    console.log('🗑️ Confirm delete for product:', productId);
    this.deleteProductId = productId;
    this.deleteProductName = productName;
  }

  deleteProduct() {
    if (this.deleteProductId) {
      console.log('🗑️ Deleting product:', this.deleteProductId);
      
      this.productService.deleteProduct(this.deleteProductId).subscribe({
        next: (response) => {
          console.log('✅ Product deleted successfully:', response);
          
          // Mettre à jour les listes locales
          this.products = this.products.filter(p => p.id !== this.deleteProductId);
          this.filteredProducts = this.filteredProducts.filter(p => p.id !== this.deleteProductId);
          
          this.deleteProductId = null;
          this.showSuccessToast('Produit supprimé avec succès');
        },
        error: (error) => {
          console.error('❌ Error deleting product:', error);
          this.deleteProductId = null;
          this.showErrorToast('Erreur lors de la suppression du produit');
        }
      });
    }
  }

  editProduct(productId: number) {
    console.log('✏️ Editing product:', productId);
    this.router.navigate(['/admin/product-form', productId]);
  }

  viewProduct(productId: number) {
    console.log('👀 Viewing product:', productId);
    this.router.navigate(['/product', productId]);
  }

  getStockColor(stock: number): string {
    if (stock === 0) return 'danger';
    if (stock < 10) return 'warning';
    return 'success';
  }

  getStockText(stock: number): string {
    if (stock === 0) return 'Rupture de stock';
    if (stock < 5) return `Stock très faible (${stock})`;
    if (stock < 10) return `Stock faible (${stock})`;
    return `En stock (${stock})`;
  }

  getImageUrl(imagePath: string): string {
    return this.productService.getImageUrl(imagePath);
  }

  // Méthodes pour les notifications
  private showSuccessToast(message: string) {
    this.toastMessage = message;
    this.toastColor = 'success';
    this.showToast = true;
  }

  private showErrorToast(message: string) {
    this.toastMessage = message;
    this.toastColor = 'danger';
    this.showToast = true;
  }

  private showInfoToast(message: string) {
    this.toastMessage = message;
    this.toastColor = 'primary';
    this.showToast = true;
  }

  // Rafraîchir la liste
  refreshProducts() {
    this.loadProducts();
  }
}