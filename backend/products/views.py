# views.py - CORRIGEZ CE FICHIER
from rest_framework import status
from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView, GenericAPIView
from rest_framework.permissions import IsAuthenticated, IsAdminUser, AllowAny
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Category, Product, Cart, CartItem
from .serializers import CategorySerializer, ProductSerializer, CartSerializer, CartItemSerializer
import uuid
from rest_framework_simplejwt.authentication import JWTAuthentication

def get_cart(request):
    user = request.user if request.user.is_authenticated else None
    if user:
        cart, created = Cart.objects.get_or_create(user=user, defaults={'guest_id': None})
        return cart, created, None
    else:
        guest_id = request.query_params.get('guest_id') if request.method == 'GET' else request.data.get('guest_id')
        if not guest_id:
            new_guest_id = uuid.uuid4()
            cart = Cart.objects.create(guest_id=new_guest_id)
            return cart, True, str(new_guest_id)
        else:
            cart = get_object_or_404(Cart, guest_id=guest_id)
            return cart, False, guest_id

# Admin Views - PERMISSIONS COHÉRENTES
class CategoryListCreateView(ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]  # ✅ Tous les utilisateurs connectés peuvent gérer les catégories
    authentication_classes = [JWTAuthentication]

class CategoryRetrieveUpdateDestroyView(RetrieveUpdateDestroyAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]  # ✅ Même permission que ListCreate
    authentication_classes = [JWTAuthentication]

class ProductListCreateView(ListCreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated]  # ✅ CHANGÉ de IsAdminUser à IsAuthenticated
    authentication_classes = [JWTAuthentication]

class ProductRetrieveUpdateDestroyView(RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated]  # ✅ CHANGÉ de IsAdminUser à IsAuthenticated
    authentication_classes = [JWTAuthentication]

# Client Views
#class ProductListView(ListCreateAPIView):
    #queryset = Product.objects.filter(stock__gt=0)
    #serializer_class = ProductSerializer
    #permission_classes = [AllowAny]

    #def post(self, request, *args, **kwargs):
        #return Response({"detail": "Only admins can create products."}, status=status.HTTP_403_FORBIDDEN)

class ProductListView(ListCreateAPIView):
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Product.objects.filter(stock__gt=0)
        
        category_id = self.request.query_params.get('category', None)
        category_name = self.request.query_params.get('category_name', None)

        print("🔍 Filtrage reçu :", category_id, category_name)

        if category_id:
            try:
                queryset = queryset.filter(category__id=int(category_id))
            except ValueError:
                queryset = queryset.none()

        if category_name:
            queryset = queryset.filter(category__name__icontains=category_name)

        return queryset

    def post(self, request, *args, **kwargs):
        return Response({"detail": "Only admins can create products."},
                        status=status.HTTP_403_FORBIDDEN)


class ProductDetailView(RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]

    def patch(self, request, *args, **kwargs):
        return Response({"detail": "Only admins can update products."}, status=status.HTTP_403_FORBIDDEN)

    def delete(self, request, *args, **kwargs):
        return Response({"detail": "Only admins can delete products."}, status=status.HTTP_403_FORBIDDEN)

# Advanced Cart Views
class CartView(GenericAPIView):
    permission_classes = [AllowAny]
    serializer_class = CartSerializer

    def get(self, request):
        cart, created, guest_id = get_cart(request)
        if created and guest_id:
            serializer = self.get_serializer(cart)
            return Response({
                "cart": serializer.data,
                "guest_id": guest_id,
                "message": "New guest cart created"
            })
        serializer = self.get_serializer(cart)
        response_data = {"cart": serializer.data}
        if guest_id:
            response_data["guest_id"] = guest_id
        return Response(response_data)

class AddToCartView(GenericAPIView):
    permission_classes = [AllowAny]
    serializer_class = CartItemSerializer

    def post(self, request):
        cart, created, new_guest_id = get_cart(request)
        product_id = request.data.get("product_id")
        quantity = request.data.get("quantity", 1)
        if not product_id:
            return Response({"error": "product_id required"}, status=status.HTTP_400_BAD_REQUEST)
        product = get_object_or_404(Product, id=product_id)

        cart_item, item_created = CartItem.objects.get_or_create(
            cart=cart, product=product, defaults={"quantity": quantity}
        )
        if not item_created:
            cart_item.quantity += quantity
            cart_item.save()

        cart_serializer = CartSerializer(cart)
        response_data = {"cart": cart_serializer.data}
        if request.user.is_anonymous and (new_guest_id or request.data.get('guest_id')):
            response_data["guest_id"] = new_guest_id or request.data.get('guest_id')
        if created:
            response_data["message"] = "New guest cart created"
        return Response(response_data)

class UpdateCartItemView(GenericAPIView):
    permission_classes = [AllowAny]
    serializer_class = CartItemSerializer

    def get_cart_for_item(self, request, pk):
        cart, _, guest_id = get_cart(request)
        cart_item = get_object_or_404(CartItem, cart=cart, id=pk)
        return cart, cart_item, guest_id

    def put(self, request, pk):
        cart, cart_item, guest_id = self.get_cart_for_item(request, pk)
        serializer = self.get_serializer(cart_item, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            cart_serializer = CartSerializer(cart)
            response_data = {"cart": cart_serializer.data}
            if guest_id:
                response_data["guest_id"] = guest_id
            return Response(response_data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        cart, cart_item, guest_id = self.get_cart_for_item(request, pk)
        cart_item.delete()
        cart_serializer = CartSerializer(cart)
        response_data = {"cart": cart_serializer.data}
        if guest_id:
            response_data["guest_id"] = guest_id
        return Response(response_data)
    























#  Public Category Views
class PublicCategoryListView(ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        return Response({"detail": "Only admins can create categories."}, status=status.HTTP_403_FORBIDDEN)


class PublicCategoryDetailView(RetrieveUpdateDestroyAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]

    def patch(self, request, *args, **kwargs):
        return Response({"detail": "Only admins can update categories."}, status=status.HTTP_403_FORBIDDEN)

    def delete(self, request, *args, **kwargs):
        return Response({"detail": "Only admins can delete categories."}, status=status.HTTP_403_FORBIDDEN)
