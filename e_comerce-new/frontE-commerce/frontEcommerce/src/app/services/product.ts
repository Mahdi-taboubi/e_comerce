// product.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Auth } from './auth';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: number;
  category_name?: string;
  stock: number;
  created_at?: string;
  updated_at?: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private baseUrl = 'http://127.0.0.1:8000/api/';

  constructor(private http: HttpClient, private authService: Auth) {}

  private getAuthHeaders(forFormData: boolean = false) {
    const token = this.authService.getToken();
    console.log('🔑 Token for auth headers:', token);
    
    if (!token) {
      console.error('❌ No token found in auth headers');
      // Vous pouvez rediriger vers login ici si nécessaire
    }
    
    let headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    });
    
    // Pour FormData, ne pas définir Content-Type (le navigateur le fera automatiquement)
    if (!forFormData) {
      headers = headers.set('Content-Type', 'application/json');
    }
    
    return { headers };
  }

  private handleError(error: HttpErrorResponse) {
    console.error('❌ API Error:', error);
    
    let errorMessage = 'Une erreur est survenue';
    if (error.error instanceof ErrorEvent) {
      // Erreur client
      errorMessage = `Erreur: ${error.error.message}`;
    } else {
      // Erreur serveur
      if (error.status === 401) {
        errorMessage = 'Session expirée. Veuillez vous reconnecter.';
      } else if (error.status === 403) {
        errorMessage = 'Accès non autorisé.';
      } else if (error.status === 413) {
        errorMessage = 'Image trop volumineuse.';
      } else {
        errorMessage = `Erreur ${error.status}: ${error.message}`;
      }
    }
    
    return throwError(() => errorMessage);
  }

  // 🌍 Produits publics (sans authentification)
  getProducts(): Observable<Product[]> {
    console.log('🌍 Loading public products...');
    return this.http.get<Product[]>(`${this.baseUrl}public/products/`)
      .pipe(catchError(this.handleError));
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}public/products/${id}/`)
      .pipe(catchError(this.handleError));
  }

  // 🗂️ Catégories (Admin - avec authentification)
  getCategories(): Observable<Category[]> {
    console.log('📥 Loading categories with auth...');
    return this.http.get<Category[]>(
      `${this.baseUrl}categories/`,
      this.getAuthHeaders()
    ).pipe(catchError(this.handleError));
  }

  // 🔐 Produits (Admin - avec authentification)
  getAllProducts(): Observable<Product[]> {
    console.log('📦 Loading all products with auth...');
    return this.http.get<Product[]>(
      `${this.baseUrl}products/`,
      this.getAuthHeaders()
    ).pipe(catchError(this.handleError));
  }

  createProduct(formData: FormData): Observable<Product> {
    console.log('📤 Creating product with FormData...');
    console.log('📦 FormData entries:');
    for (let pair of (formData as any).entries()) {
      console.log(`  ${pair[0]}:`, pair[1]);
    }
    
    return this.http.post<Product>(
      `${this.baseUrl}products/`,
      formData,
      this.getAuthHeaders(true)
    ).pipe(catchError(this.handleError));
  }

  updateProduct(id: number, formData: FormData): Observable<Product> {
    console.log('📝 Updating product with FormData...');
    console.log('📦 FormData entries:');
    for (let pair of (formData as any).entries()) {
      console.log(`  ${pair[0]}:`, pair[1]);
    }
    
    return this.http.patch<Product>(
      `${this.baseUrl}products/${id}/`,
      formData,
      this.getAuthHeaders(true)
    ).pipe(catchError(this.handleError));
  }

  // Nouvelle méthode spéciale pour uploader seulement l'image
  updateProductImage(id: number, imageFile: File): Observable<Product> {
    console.log('🖼️ Updating product image only...');
    
    const formData = new FormData();
    formData.append('image', imageFile);
    
    return this.http.patch<Product>(
      `${this.baseUrl}products/${id}/`,
      formData,
      this.getAuthHeaders(true)
    ).pipe(catchError(this.handleError));
  }

  deleteProduct(id: number): Observable<any> {
    console.log('🗑️ Deleting product...');
    return this.http.delete(
      `${this.baseUrl}products/${id}/`,
      this.getAuthHeaders()
    ).pipe(catchError(this.handleError));
  }

  // 🖼️ Gestion URL image
  getImageUrl(relativePath: string): string {
    if (!relativePath) return 'assets/img/no-image.png';
    if (relativePath.startsWith('http')) return relativePath;
    
    // Nettoyer le chemin s'il contient déjà l'URL de base
    const cleanPath = relativePath.replace('http://127.0.0.1:8000', '');
    return `http://127.0.0.1:8000${cleanPath}`;
  }

  getProductsByCategory(categoryId: number): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}public/products/?category=${categoryId}`)
      .pipe(catchError(this.handleError));
  }

  getProductsByCategoryName(categoryName: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}public/products/?category_name=${categoryName}`)
      .pipe(catchError(this.handleError));
  }
}