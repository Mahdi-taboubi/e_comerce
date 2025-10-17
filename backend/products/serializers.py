from rest_framework import serializers
from .models import Category, Product, Cart, CartItem

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ("id", "name", "description")

class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source="category", write_only=True
    )

    class Meta:
        model = Product
        fields = ("id", "name", "description", "price", "stock", "category", "category_id", "image", "created_at", "updated_at")

class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    subtotal = serializers.SerializerMethodField()

    class Meta:
        model = CartItem
        fields = ("id", "product", "quantity", "subtotal")

    def get_subtotal(self, obj):
        return obj.get_subtotal()

class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    total = serializers.SerializerMethodField()
    guest_id = serializers.UUIDField(read_only=True, allow_null=True)

    class Meta:
        model = Cart
        fields = ("id", "items", "total", "guest_id", "created_at")

    def get_total(self, obj):
        return sum(item.get_subtotal() for item in obj.items.all())