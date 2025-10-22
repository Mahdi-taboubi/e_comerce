// category-form.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  IonButtons,
  IonToolbar,
  IonTitle,
  IonHeader,
  IonBackButton,
  IonText,
  IonSpinner
} from '@ionic/angular/standalone';
import { Router, ActivatedRoute } from '@angular/router';
import { CategoryService, Category } from '../../../services/category';
import { Auth } from '../../../services/auth';

@Component({
  selector: 'app-category-form',
  standalone: true,
  templateUrl: './category-form.page.html',
  styleUrls: ['./category-form.page.scss'],
  imports: [
    CommonModule, 
    FormsModule, 
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonButton,
    IonButtons,
    IonToolbar,
    IonTitle,
    IonHeader,
    IonBackButton,
    IonText,
    IonSpinner
  ]
})
export class CategoryFormPage implements OnInit {
  category: Category = { name: '', description: '' };
  isEditing = false;
  id?: number;
  isLoading = false;
  errorMessage = '';

  constructor(
    private categoryService: CategoryService,
    private auth: Auth,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    // Vérifier si l'utilisateur est admin
    if (!this.auth.isAdmin()) {
      this.router.navigate(['/login']);
      return;
    }

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditing = true;
      this.id = +idParam;
      this.loadCategory();
    }
  }

  loadCategory() {
    this.isLoading = true;
    this.categoryService.getCategory(this.id!).subscribe({
      next: (data: Category) => {
        this.category = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement:', error);
        this.errorMessage = 'Erreur lors du chargement de la catégorie';
        this.isLoading = false;
      }
    });
  }

  onSubmit() {
    if (!this.category.name.trim()) {
      this.errorMessage = 'Le nom est obligatoire';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    if (this.isEditing && this.id) {
      this.categoryService.updateCategory(this.id, this.category).subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/admin/category-list']);
        },
        error: (error) => {
          console.error('Erreur lors de la modification:', error);
          this.errorMessage = 'Erreur lors de la modification';
          this.isLoading = false;
        }
      });
    } else {
      this.categoryService.createCategory(this.category).subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/admin/category-list']);
        },
        error: (error) => {
          console.error('Erreur lors de la création:', error);
          this.errorMessage = 'Erreur lors de la création';
          this.isLoading = false;
        }
      });
    }
  }
}