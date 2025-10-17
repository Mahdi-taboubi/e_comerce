import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonCardSubtitle,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonChip,
  IonProgressBar,
  IonItem,
  IonLabel,
  IonBadge,
  IonList,
  IonThumbnail
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  bag, 
  people, 
  cart, 
  statsChart, 
  settings, 
  star, 
  alertCircle,
  trendingUp,
  time,
  checkmarkCircle,
  closeCircle
} from 'ionicons/icons';
import { HeaderComponent } from '../../components/header/header.component';

interface DashboardCard {
  title: string;
  description: string;
  icon: string;
  route: string;
  color: string;
  stats?: string;
}

interface RecentOrder {
  id: number;
  customer: string;
  amount: number;
  status: 'completed' | 'pending' | 'cancelled';
  date: string;
  items: number;
}

interface Stats {
  totalProducts: number;
  totalOrders: number;
  totalCustomers: number;
  revenue: number;
  pendingOrders: number;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonCardSubtitle,
    IonButton,
    IonGrid,
    IonRow,
    IonCol,
    IonIcon,
    IonChip,
    IonProgressBar,
    IonItem,
    IonLabel,
    IonBadge,
    IonList,
    IonThumbnail,
    RouterLink,
    HeaderComponent
  ],
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin-dashboard.page.scss']
})
export class AdminDashboardPage implements OnInit {
  dashboardCards: DashboardCard[] = [];
  recentOrders: RecentOrder[] = [];
  stats: Stats = {
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0,
    revenue: 0,
    pendingOrders: 0
  };
  
  isLoading = true;

  constructor() {
    addIcons({ 
      bag, people, cart, statsChart, settings, star, alertCircle,
      trendingUp, time, checkmarkCircle, closeCircle
    });
  }

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    // Simulation de chargement des données
    setTimeout(() => {
      this.stats = {
        totalProducts: 0,
        totalOrders: 0,
        totalCustomers: 0,
        revenue: 0,
        pendingOrders: 0
      };

      this.dashboardCards = [
        {
          title: 'Gérer les Produits',
          description: 'Ajouter, modifier ou supprimer des produits de votre catalogue',
          icon: 'bag',
          route: '/product-form',
          color: 'primary',
          stats: 'produits'
        },
        {
          title: 'Commandes',
          description: 'Suivre et gérer les commandes des clients',
          icon: 'cart',
          route: '/admin/orders',
          color: 'secondary',
          stats: ' en attente'
        },
        {
          title: 'Clients',
          description: 'Gérer les comptes clients et leurs informations',
          icon: 'people',
          route: '/admin/customers',
          color: 'tertiary',
          stats: ' clients'
        },
        
        {
          title: 'Catégories',
          description: 'Organiser les produits par catégories',
          icon: 'star',
          route: '/admin/category-form',
          color: 'warning',
          stats: 'catégories'
        },
        
      ];

      

      this.isLoading = false;
    }, 1500);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'completed': return 'success';
      case 'pending': return 'warning';
      case 'cancelled': return 'danger';
      default: return 'medium';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'completed': return 'checkmark-circle';
      case 'pending': return 'time';
      case 'cancelled': return 'close-circle';
      default: return 'alert-circle';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('fr-FR');
  }
}