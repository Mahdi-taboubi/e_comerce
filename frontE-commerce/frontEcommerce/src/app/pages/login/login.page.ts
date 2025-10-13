import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule],
})
export class LoginPage {
  username = '';
  password = '';

  constructor(
    private authService: Auth,
    private toastCtrl: ToastController,
    private router: Router
  ) {}

  async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2500,
      position: 'top',
      cssClass: 'toast-top-right',
      buttons: [{ text: 'OK', role: 'cancel' }],
    });
    await toast.present();
  }

  login() {
    const credentials = {
      username: this.username,
      password: this.password,
    };

    this.authService.login(credentials).subscribe({
      next: (response) => {
        console.log('✅ Logged in:', response);
        localStorage.setItem('access', response.access);
        localStorage.setItem('refresh', response.refresh);
        localStorage.setItem('user', JSON.stringify(response.user));

        this.showToast(`Bienvenue ${response.user.username} 🎉`);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        const msg =
          err.error?.detail || 'Nom d’utilisateur ou mot de passe incorrect ❌';
        this.showToast(msg);
      },
    });
  }
}
