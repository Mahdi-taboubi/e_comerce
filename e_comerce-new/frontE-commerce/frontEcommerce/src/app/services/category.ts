// category.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, throwError, tap } from 'rxjs';

export interface Category {
  id?: number;
  name: string;
  description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private apiUrl = 'http://localhost:8000/api/categories';

  constructor(private http: HttpClient, private router: Router) {}

  private getAuthHeaders(): { headers: HttpHeaders } {
    const token = localStorage.getItem('access_token');
    console.log('🔑 Token from localStorage:', token);
    
    if (!token) {
      console.error('❌ No token found in localStorage');
      this.router.navigate(['/login']);
      throw new Error('No authentication token');
    }
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    
    console.log('📨 Headers:', headers);
    return { headers };
  }

  private handleError(error: HttpErrorResponse) {
    console.error('❌ API Error:', error);
    console.error('❌ Error status:', error.status);
    console.error('❌ Error message:', error.message);
    console.error('❌ Error URL:', error.url);
    
    if (error.status === 401) {
      console.error('🔐 Unauthorized - Token may be invalid or expired');
      this.router.navigate(['/login']);
    } else if (error.status === 403) {
      console.error('🚫 Forbidden - User does not have permission');
      // Vous pouvez rediriger vers une page d'accès refusé
    }
    return throwError(() => error);
  }

  /*getAllCategories(): Observable<Category[]> {
    console.log('📥 GET ALL Categories');
    return this.http.get<Category[]>(this.apiUrl, this.getAuthHeaders())
      .pipe(
        tap(data => console.log('✅ GET ALL Success:', data)),
        catchError(this.handleError.bind(this))
      );
  }*/

  getAllCategories(): Observable<Category[]> {
  console.log('📥 GET ALL Categories (public)');
  return this.http.get<Category[]>(`http://localhost:8000/api/public/categories/`)
    .pipe(
      tap(data => console.log('✅ GET ALL Success:', data)),
      catchError(this.handleError.bind(this))
    );
  }
    

  getCategory(id: number): Observable<Category> {
    console.log(`📥 GET Category ${id}`);
    return this.http.get<Category>(`${this.apiUrl}/${id}/`, this.getAuthHeaders())
      .pipe(
        tap(data => console.log(`✅ GET ${id} Success:`, data)),
        catchError(this.handleError.bind(this))
      );
  }

  createCategory(category: Category): Observable<Category> {
    console.log('📤 CREATE Category:', category);
    return this.http.post<Category>(
      `${this.apiUrl}/`,
      category,
      this.getAuthHeaders()
    ).pipe(
      tap(data => console.log('✅ CREATE Success:', data)),
      catchError(this.handleError.bind(this))
    );
  }

  updateCategory(id: number, category: Category): Observable<Category> {
    console.log(`📝 UPDATE Category ${id}:`, category);
    return this.http.put<Category>(
      `${this.apiUrl}/${id}/`,
      category,
      this.getAuthHeaders()
    ).pipe(
      tap(data => console.log(`✅ UPDATE ${id} Success:`, data)),
      catchError(this.handleError.bind(this))
    );
  }

  deleteCategory(id: number): Observable<any> {
    console.log(`🗑️ DELETE Category ${id}`);
    return this.http.delete<any>(
      `${this.apiUrl}/${id}/`,
      this.getAuthHeaders()
    ).pipe(
      tap(data => console.log(`✅ DELETE ${id} Success:`, data)),
      catchError(this.handleError.bind(this))
    );
  }
}