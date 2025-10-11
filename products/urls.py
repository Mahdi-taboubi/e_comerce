from django.urls import path
from .views import (
    CategoryListCreateView,
    ProductListCreateView,
    ProductRetrieveUpdateDestroyView,
    ProductListView,
    ProductDetailView,
    CartView,
    AddToCartView,
    UpdateCartItemView,
)

urlpatterns = [
    # Admin
    path("categories/", CategoryListCreateView.as_view(), name="category-list-create"),
    path("products/", ProductListCreateView.as_view(), name="product-list-create"),
    path("products/<int:pk>/", ProductRetrieveUpdateDestroyView.as_view(), name="product-detail"),

    # Client
    path("public/products/", ProductListView.as_view(), name="public-product-list"),
    path("public/products/<int:pk>/", ProductDetailView.as_view(), name="public-product-detail"),
    path("cart/", CartView.as_view(), name="cart"),
    path("cart/add/", AddToCartView.as_view(), name="add-to-cart"),
    path("cart/items/<int:pk>/", UpdateCartItemView.as_view(), name="update-cart-item"),
]