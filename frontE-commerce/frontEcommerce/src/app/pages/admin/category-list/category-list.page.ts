// category-list.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonText, // ✅ Ajouter IonText
  IonSpinner // ✅ Ajouter IonSpinner
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { CategoryService, Category } from '../../../services/category';
import { HeaderComponent } from '../../../components/header/header.component';
import { addIcons } from 'ionicons';
import { addCircleOutline, createOutline, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-category-list',
  standalone: true,
  templateUrl: './category-list.page.html',
  styleUrls: ['./category-list.page.scss'],
  imports: [
    CommonModule, 
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardContent,
    IonText, // ✅ Ajouter dans les imports
    IonSpinner, // ✅ Ajouter dans les imports
    HeaderComponent
  ]
})
export class CategoryListPage implements OnInit {
  categories: Category[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(
    private categoryService: CategoryService, 
    private router: Router
  ) {
    addIcons({ addCircleOutline, createOutline, trashOutline });
  }

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.isLoading = true;
    this.categoryService.getAllCategories().subscribe({
      next: (data: Category[]) => {
        this.categories = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement:', error);
        this.errorMessage = 'Erreur lors du chargement des catégories';
        this.isLoading = false;
      }
    });
  }

  editCategory(id: number) {
    this.router.navigate(['/admin/category-form', id]);
  }

  deleteCategory(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
      this.categoryService.deleteCategory(id).subscribe({
        next: () => {
          this.loadCategories();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          this.errorMessage = 'Erreur lors de la suppression';
        }
      });
    }
  }
}