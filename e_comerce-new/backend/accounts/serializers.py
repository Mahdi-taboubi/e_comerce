from rest_framework import serializers
from django.contrib.auth import authenticate
from .models import User
from products.models import Cart, CartItem
from django.shortcuts import get_object_or_404
import uuid

def merge_carts(user, guest_id):
    try:
        guest_cart = get_object_or_404(Cart, guest_id=guest_id)
        user_cart, created = Cart.objects.get_or_create(user=user)
        for item in guest_cart.items.all():
            user_item, item_created = CartItem.objects.get_or_create(
                cart=user_cart,
                product=item.product,
                defaults={'quantity': item.quantity}
            )
            if not item_created:
                user_item.quantity += item.quantity
                user_item.save()
        guest_cart.delete()
    except Cart.DoesNotExist:
        pass  # No guest cart to merge

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    password_confirm = serializers.CharField(write_only=True)
    guest_id = serializers.UUIDField(required=False, allow_null=True, write_only=True)

    class Meta:
        model = User
        fields = ("username", "email", "password", "password_confirm", "phone", "address", "user_type", "guest_id")

    def validate(self, data):
        if data["password"] != data["password_confirm"]:
            raise serializers.ValidationError("Passwords do not match.")
        return data

    def create(self, validated_data):
        guest_id = validated_data.pop("guest_id", None)
        validated_data.pop("password_confirm", None)

        # Gérer user_type dynamique
        user_type = validated_data.get("user_type", "client")
        if user_type not in ["client", "admin"]:
            user_type = "client"
        validated_data["user_type"] = user_type

        user = User.objects.create_user(**validated_data)

        if guest_id:
            merge_carts(user, guest_id)

        return user

class UserLoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField()
    guest_id = serializers.UUIDField(required=False, allow_null=True, write_only=True)

    def validate(self, data):
        user = authenticate(**{k: v for k, v in data.items() if k in ['username', 'password']})
        if user and user.is_active:
            data['user'] = user
            return data
        raise serializers.ValidationError("Invalid credentials.")

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "username", "email", "phone", "address", "user_type")
        read_only_fields = ("id", "user_type")

    def update(self, instance, validated_data):
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance
