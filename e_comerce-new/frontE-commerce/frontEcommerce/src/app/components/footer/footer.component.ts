import { Component } from '@angular/core';
import { IonFooter, IonIcon } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  imports: [
    CommonModule,     
    RouterLink,       
    IonFooter,        
    IonIcon,
    FormsModule         
  ],
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  email = '';


  subscribeToNewsletter(event: Event) {
    event.preventDefault();
    if (this.email) {
      alert(`Merci pour votre inscription, ${this.email} ! 🎉`);
      this.email = '';
    }
  }
}