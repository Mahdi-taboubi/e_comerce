from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    USER_TYPE_CHOICES = (
        ("admin", "Admin"),
        ("client", "Client"),
    )
    user_type = models.CharField(max_length=10, choices=USER_TYPE_CHOICES, default="client")
    phone = models.CharField(max_length=15, blank=True, null=True)
    address = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.username