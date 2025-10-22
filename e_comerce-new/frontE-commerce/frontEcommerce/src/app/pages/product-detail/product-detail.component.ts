import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ActionSheetController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { ProductService, Product } from '../../services/product';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { FooterComponent } from 'src/app/components/footer/footer.component';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, IonicModule, HeaderComponent, FooterComponent],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss'],
  standalone: true,
})
export class ProductDetailComponent implements OnInit {
  product!: Product;
  isLoading = true;
  isTakingPicture = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private actionSheetCtrl: ActionSheetController
  ) {}

  ngOnInit() {
    this.loadProduct();
  }

  loadProduct() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.productService.getProduct(id).subscribe({
        next: (res) => {
          this.product = res;
          this.isLoading = false;
        },
        error: (err) => {
          console.error(err);
          this.isLoading = false;
        }
      });
    }
  }

  async presentActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Choisir une image',
      buttons: [
        {
          text: 'Prendre une photo',
          icon: 'camera',
          handler: () => {
            this.takePicture(CameraSource.Camera);
          }
        },
        {
          text: 'Choisir depuis la galerie',
          icon: 'image',
          handler: () => {
            this.takePicture(CameraSource.Photos);
          }
        },
        {
          text: 'Annuler',
          icon: 'close',
          role: 'cancel'
        }
      ]
    });

    await actionSheet.present();
  }

  async takePicture(source: CameraSource) {
    try {
      this.isTakingPicture = true;
      
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: source,
        saveToGallery: source === CameraSource.Camera // Sauvegarder seulement si prise par caméra
      });

      if (image.webPath) {
        await this.uploadPicture(image.webPath);
      }
      
    } catch (error) {
      console.error('Erreur:', error);
      // Si l'utilisateur annule, on ne fait rien
    } finally {
      this.isTakingPicture = false;
    }
  }

  async uploadPicture(imagePath: string) {
    try {
      // Convertir l'image en Blob
      const response = await fetch(imagePath);
      const blob = await response.blob();
      
      // Créer FormData
      const formData = new FormData();
      formData.append('image', blob, `product_${Date.now()}.jpg`);
      
      // Mettre à jour le produit avec la nouvelle image
      const updatedProduct = await this.productService.updateProduct(
        this.product.id, 
        formData
      ).toPromise();

      if (updatedProduct) {
        this.product = updatedProduct;
        console.log('✅ Image mise à jour avec succès');
      }
      
    } catch (error) {
      console.error('Erreur upload:', error);
    }
  }

  // Méthode utilitaire pour obtenir l'URL de l'image
  getImageUrl(imagePath: string): string {
    return this.productService.getImageUrl(imagePath);
  }

  addToCart(product: Product) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find((item: any) => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('cartUpdated'));
    console.log('🛒 Produit ajouté:', product.name);
  }
}