import { Component } from '@angular/core';
import { IonicModule,ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';


@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule]
})
export class RegisterPage {
  username = '';
  email = '';
  password = '';
  password_confirm = '';
  phone = '';
  address = '';
  message = '';
  errorMessage = '';

  constructor(private authService: Auth,private toastCtrl: ToastController) {}

   async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2500,
      position:'top',
      cssClass: 'toast-top-right', // css personalisé 
      buttons: [
        {
          text: 'OK',
          role: 'cancel'
        }
      ]
    });
    await toast.present();
  }

  register() {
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
        this.showToast('Compte créé avec succès 🎉');

      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        const msg =
          err.error?.detail ||
          'Erreur lors de la création du compte';
        this.showToast(msg);
      }
    });
  }
}