import { Component } from '@angular/core';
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
  IonButton,
  IonToast,
  IonLabel,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Auth } from '../../services/auth';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [
    CommonModule,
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
    IonButton,
    IonToast,
    IonLabel,
    IonGrid,
    IonRow,
    IonCol,
    RouterLink,
    HeaderComponent
  ]
})
export class RegisterPage {
  username = '';
  email = '';
  password = '';
  password_confirm = '';
  phone = '';
  address = '';
  
  showToast = false;
  toastMessage = '';
  toastColor = 'success';

  constructor(
    private authService: Auth,
    private router: Router
  ) {}

  register() {
    if (!this.username || !this.email || !this.password || !this.password_confirm) {
      this.showErrorToast('Veuillez remplir tous les champs obligatoires ❌');
      return;
    }

    if (this.password !== this.password_confirm) {
      this.showErrorToast('Les mots de passe ne correspondent pas ❌');
      return;
    }

    const userData = {
      username: this.username,
      email: this.email,
      password: this.password,
      password_confirm: this.password_confirm,
      phone: this.phone,
      address: this.address,
      user_type: 'client'
    };

    this.authService.register(userData).subscribe({
      next: (response) => {
        console.log('✅ Registered:', response);
        this.showSuccessToast('Compte créé avec succès 🎉');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        const msg = err.error?.detail || 'Erreur lors de la création du compte';
        this.showErrorToast(msg);
      }
    });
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