import { Routes } from '@angular/router';

export const routes: Routes = [
  // Redirection par défaut vers home
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Pages publiques
  { path: 'home', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage) },
  { path: 'login', loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage) },
  { path: 'register', loadComponent: () => import('./pages/register/register.page').then(m => m.RegisterPage) },

  // Pages utilisateur
  { path: 'cart', loadComponent: () => import('./pages/cart/cart.page').then(m => m.CartPage) },
  { path: 'product', loadComponent: () => import('./pages/product/product.page').then(m => m.ProductPage) },
  {path: 'contact', loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent) },
  {path: 'shop', loadComponent: () => import('./pages/shop/shop.component').then(m => m.ShopPage)},
  { path: 'product/:id', loadComponent: () => import('./pages/product-detail/product-detail.component').then(m => m.ProductDetailComponent)},




  // Pages admin
  { path: 'product-list', loadComponent: () => import('./pages/admin/product-list/product-list.page').then(m => m.ProductListPage) },
  { path: 'product-form', loadComponent: () => import('./pages/admin/product-form/product-form.page').then(m => m.ProductFormPage) },
{
  path: 'admin/category-list',
  loadComponent: () => import('./pages/admin/category-list/category-list.page').then(m => m.CategoryListPage)
},

{
  path: 'admin/category-list',
  loadComponent: () => import('./pages/admin/category-list/category-list.page').then(m => m.CategoryListPage)
},
{
  path: 'admin/category-form',
  loadComponent: () => import('./pages/admin/category-form/category-form.page').then(m => m.CategoryFormPage)
},
{
  path: 'admin/category-form/:id',
  loadComponent: () => import('./pages/admin/category-form/category-form.page').then(m => m.CategoryFormPage)
},

  // Dashboards
  { path: 'admin-dashboard', loadComponent: () => import('./pages/admin-dashboard/admin-dashboard.page').then(m => m.AdminDashboardPage) },
  { path: 'client-dashboard', loadComponent: () => import('./pages/client-dashboard/client-dashboard.page').then(m => m.ClientDashboardPage) },

  // Page 404 (catch-all)
  { path: '**', redirectTo: 'home' },
  {
    path: 'category-list',
    loadComponent: () => import('./pages/admin/category-list/category-list.page').then( m => m.CategoryListPage)
  },
  {
    path: 'category-form',
    loadComponent: () => import('./pages/admin/category-form/category-form.page').then( m => m.CategoryFormPage)
  }
];
