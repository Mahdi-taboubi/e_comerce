import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { IonInput, IonTextarea, IonButton, IonContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    HeaderComponent,
    FooterComponent,
    IonInput,
    IonTextarea,
    IonButton,
    IonContent,
  ],
  standalone: true,
})
export class ContactComponent  {

    constructor() { }


  contact = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit() {
    if (!this.contact.name || !this.contact.email || !this.contact.message) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    alert(`Merci ${this.contact.name}, votre message a été envoyé avec succès 💌`);
    this.contact = { name: '', email: '', message: '' };
  }


  

}
