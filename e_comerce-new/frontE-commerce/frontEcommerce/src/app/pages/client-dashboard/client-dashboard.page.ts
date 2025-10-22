import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from '../../components/header/header.component';

interface Task {
  title: string;
  description: string;
}

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, IonicModule, HeaderComponent],
  template: `
    <app-header></app-header>
    <ion-content class="ion-padding">
      <h2>Bienvenue sur votre espace client 🛍️</h2>
      <ion-grid>
        <ion-row *ngFor="let task of tasks">
          <ion-col size="12" size-md="6" size-lg="4">
            <ion-card>
              <ion-card-header>
                <ion-card-title>{{ task.title }}</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                {{ task.description }}
                <ion-button color="secondary" expand="block">Voir</ion-button>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  `,
})
export class ClientDashboardPage implements OnInit {
  tasks: Task[] = [];

  ngOnInit() {
    this.tasks = [
      { title: 'Voir mes commandes', description: 'Consulter l’historique de vos commandes.' },
      { title: 'Mettre à jour mon profil', description: 'Modifier vos informations personnelles.' },
      { title: 'Suivre les livraisons', description: 'Vérifier l’état de vos colis.' },
      { title: 'Découvrir les offres', description: 'Consulter les promotions et nouveautés.' },
    ];
  }
}
