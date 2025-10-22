from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

class CustomUserAdmin(UserAdmin):
    model = User
    list_display = ["username", "email", "user_type", "phone"]
    fieldsets = UserAdmin.fieldsets + (
        ("Additional Info", {"fields": ("phone", "address", "user_type")}),
    )

admin.site.register(User, CustomUserAdmin)