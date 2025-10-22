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
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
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
export class LoginPage {
  username = '';
  password = '';
  showToast = false;
  toastMessage = '';
  toastColor = 'success';

  constructor(
    private authService: Auth,
    private router: Router
  ) {}

  login() {
    if (!this.username || !this.password) {
      this.showErrorToast('Veuillez remplir tous les champs ❌');
      return;
    }

    const credentials = { 
      username: this.username, 
      password: this.password 
    };

    this.authService.login(credentials).subscribe({
      next: (response) => {
        console.log('✅ Logged in:', response);
        this.showSuccessToast(`Bienvenue ${response.user.username} 🎉`);

        // Redirection selon le rôle
        if (response.user.user_type === 'admin') {
          this.router.navigate(['/admin-dashboard']);
        } else {
          this.router.navigate(['/client-dashboard']);
        }
      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        const msg = err.error?.detail || 'Nom d\'utilisateur ou mot de passe incorrect ❌';
        this.showErrorToast(msg);
      },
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