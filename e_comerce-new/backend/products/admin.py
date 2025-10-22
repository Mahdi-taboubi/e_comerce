from django.contrib import admin
from .models import Category, Product, Cart, CartItem

class CartItemInline(admin.TabularInline):
    model = CartItem
    extra = 0

class CartAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'guest_id', 'created_at']
    inlines = [CartItemInline]

admin.site.register(Category)
admin.site.register(Product)
admin.site.register(Cart, CartAdmin)
admin.site.register(CartItem)