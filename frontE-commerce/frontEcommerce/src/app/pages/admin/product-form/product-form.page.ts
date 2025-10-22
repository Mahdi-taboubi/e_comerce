// product-form.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonInput,
  IonTextarea,
  IonButton,
  IonSelect,
  IonSelectOption,
  IonLabel,
  IonToast,
  IonImg, 
  IonSpinner,
  IonThumbnail,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonActionSheet,
  ActionSheetController
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { save, arrowBack, camera, images, trash } from 'ionicons/icons';

import { HeaderComponent } from '../../../components/header/header.component';
import { ProductService, Product, Category } from '../../../services/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    IonImg,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonInput,
    IonTextarea,
    IonButton,
    IonSelect,
    IonSelectOption,
    IonLabel,
    IonToast,
    IonSpinner,
    IonThumbnail,
    IonGrid,
    IonRow,
    IonCol,
    IonIcon,
    IonActionSheet,
    HeaderComponent
  ],
  templateUrl: './product-form.page.html'
})
export class ProductFormPage implements OnInit {
  // ✅ CORRECTION : Initialisation correcte avec category = null au lieu de 0
  product: Partial<Product> = {
    name: '',
    description: '',
    price: 0,
    category: null as any, // ✅ Utiliser null au lieu de 0
    stock: 0,
    image: ''
  };
  
  categories: Category[] = [];
  isEditing = false;
  isLoading = false;
  isLoadingCategories = false;
  imageFile: File | null = null;
  imagePreview: string | null = null;
  
  showToast = false;
  toastMessage = '';
  toastColor = 'success';

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router,
    private actionSheetCtrl: ActionSheetController
  ) {
    addIcons({ save, arrowBack, camera, images, trash });
  }

  ngOnInit() {
    this.loadCategories();
    
    const productId = this.route.snapshot.params['id'];
    if (productId) {
      this.isEditing = true;
      this.loadProduct(parseInt(productId));
    }
  }

  loadProduct(id: number) {
    this.isLoading = true;
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        this.product = {
          ...product,
          category: product.category
        };
        this.imagePreview = product.image ? this.productService.getImageUrl(product.image) : null;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement du produit:', error);
        this.showErrorToast('Erreur lors du chargement du produit');
        this.isLoading = false;
      }
    });
  }

  loadCategories() {
    this.isLoadingCategories = true;
    this.productService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
        console.log('📋 Categories loaded:', this.categories);
        this.isLoadingCategories = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des catégories:', error);
        this.isLoadingCategories = false;
        this.showErrorToast('Erreur lors du chargement des catégories');
      }
    });
  }

  async openImageSource() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Choisir une image',
      buttons: [
        {
          text: 'Prendre une photo',
          icon: 'camera',
          handler: () => this.takePhoto()
        },
        {
          text: 'Choisir dans la galerie',
          icon: 'images',
          handler: () => this.pickFromGallery()
        },
        {
          text: 'Annuler',
          role: 'cancel'
        }
      ]
    });
    await actionSheet.present();
  }

  async takePhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      if (image.dataUrl) {
        this.handleCameraImage(image.dataUrl);
      }
    } catch (error) {
      console.error('Erreur avec la caméra:', error);
      this.showErrorToast('Erreur lors de la prise de photo');
    }
  }

  async pickFromGallery() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos
      });

      if (image.dataUrl) {
        this.handleCameraImage(image.dataUrl);
      }
    } catch (error) {
      if (error !== 'User cancelled photos app') {
        console.error('Erreur avec la galerie:', error);
        this.showErrorToast('Erreur lors de la sélection depuis la galerie');
      }
    }
  }

  private handleCameraImage(dataUrl: string) {
    this.imagePreview = dataUrl;
    this.dataUrlToFile(dataUrl, 'product-image.jpg')
      .then(file => {
        this.imageFile = file;
      })
      .catch(error => {
        console.error('Erreur conversion image:', error);
        this.showErrorToast('Erreur de traitement de l\'image');
      });
  }

  private dataUrlToFile(dataUrl: string, filename: string): Promise<File> {
    return new Promise((resolve, reject) => {
      const arr = dataUrl.split(',');
      const mime = arr[0].match(/:(.*?);/)?.[1];
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      resolve(new File([u8arr], filename, { type: mime }));
    });
  }

  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.imageFile = file;
      const reader = new FileReader();
      reader.onload = () => this.imagePreview = reader.result as string;
      reader.readAsDataURL(file);
    }
  }

  removeImage() {
    this.imageFile = null;
    this.imagePreview = null;
    this.product.image = '';
  }

  onSubmit() {
    console.log('🔄 Submitting form...');
    console.log('📦 Product data:', this.product);
    console.log('📦 Selected category:', this.product.category);
    console.log('📦 Categories available:', this.categories);
    
    if (!this.isFormValid()) {
      this.showErrorToast('Veuillez remplir tous les champs obligatoires');
      return;
    }

    this.isLoading = true;

    // ✅ CORRECTION : Création du FormData
    const formData = new FormData();
    formData.append('name', this.product.name || '');
    formData.append('description', this.product.description || '');
    formData.append('price', (this.product.price || 0).toString());
    formData.append('stock', (this.product.stock || 0).toString());
    
    // ✅ CORRECTION : Vérification que la catégorie est sélectionnée
    if (this.product.category) {
      formData.append('category_id', this.product.category.toString());
    } else {
      this.showErrorToast('Veuillez sélectionner une catégorie');
      this.isLoading = false;
      return;
    }

    // ✅ Gestion de l'image
    if (this.imageFile) {
      formData.append('image', this.imageFile);
    }

    console.log('📤 Sending FormData to API...');
    
    // ✅ Choix entre création et modification
    const request = this.isEditing
      ? this.productService.updateProduct(this.product.id!, formData)
      : this.productService.createProduct(formData);

    request.subscribe({
      next: (response) => {
        console.log('✅ Success response:', response);
        this.isLoading = false;
        this.showSuccessToast(
          this.isEditing ? 'Produit modifié avec succès' : 'Produit créé avec succès'
        );
        setTimeout(() => this.router.navigate(['/admin/product-list']), 1500);
      },
      error: (error) => {
        this.isLoading = false;
        console.error('❌ Error response:', error);
        console.error('❌ Error details:', error.error);
        
        let errorMessage = 'Erreur lors de la sauvegarde du produit';
        if (error.error) {
          if (typeof error.error === 'string') {
            errorMessage = error.error;
          } else if (error.error.detail) {
            errorMessage = error.error.detail;
          } else {
            const errors = [];
            for (const key in error.error) {
              if (Array.isArray(error.error[key])) {
                errors.push(`${key}: ${error.error[key].join(', ')}`);
              } else {
                errors.push(`${key}: ${error.error[key]}`);
              }
            }
            if (errors.length > 0) {
              errorMessage = errors.join('\n');
            }
          }
        }
        
        this.showErrorToast(errorMessage);
      }
    });
  }

  private isFormValid(): boolean {
    const isValid = !!(
      this.product.name &&
      this.product.name.trim() &&
      this.product.description &&
      this.product.description.trim() &&
      this.product.price &&
      this.product.price > 0 &&
      this.product.category && // ✅ Vérifie que category n'est pas null/undefined
      this.product.category > 0 &&
      this.product.stock !== undefined &&
      this.product.stock >= 0
    );
    
    console.log('✅ Form validation result:', isValid);
    return isValid;
  }

  private showSuccessToast(message: string) {
    this.toastMessage = message;
    this.toastColor = 'success';
    this.showToast = true;
  }

  private showErrorToast(message: string) {
    this.toastMessage = message;
    this.toastColor = 'danger';
    this.showToast = true;
  }
}