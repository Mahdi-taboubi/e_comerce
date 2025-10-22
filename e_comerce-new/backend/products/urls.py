# Dans urls.py
from django.urls import path
from .views import (
    CategoryListCreateView,
    CategoryRetrieveUpdateDestroyView,  # ✅ Importer la nouvelle vue
    ProductListCreateView,
    ProductRetrieveUpdateDestroyView,
    ProductListView,
    ProductDetailView,
    CartView,
    AddToCartView,
    UpdateCartItemView,
    PublicCategoryListView,
    PublicCategoryDetailView

)

urlpatterns = [
    # Admin - Catégories
    path("categories/", CategoryListCreateView.as_view(), name="category-list-create"),
    path("categories/<int:pk>/", CategoryRetrieveUpdateDestroyView.as_view(), name="category-detail"),  # ✅ AJOUTER CETTE LIGNE
    
    # Admin - Produits
    path("products/", ProductListCreateView.as_view(), name="product-list-create"),
    path("products/<int:pk>/", ProductRetrieveUpdateDestroyView.as_view(), name="product-detail"),

    # Client
    path("public/products/", ProductListView.as_view(), name="public-product-list"),
    path("public/products/<int:pk>/", ProductDetailView.as_view(), name="public-product-detail"),
    path("cart/", CartView.as_view(), name="cart"),
    path("cart/add/", AddToCartView.as_view(), name="add-to-cart"),
    path("cart/items/<int:pk>/", UpdateCartItemView.as_view(), name="update-cart-item"),



    # Client - Public
    path("public/categories/", PublicCategoryListView.as_view(), name="public-category-list"),
    path("public/categories/<int:pk>/", PublicCategoryDetailView.as_view(), name="public-category-detail"),

]