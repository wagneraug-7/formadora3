import { Component, OnInit, inject } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton 
} from '@ionic/angular/standalone';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton
  ],
})
export class Tab2Page implements OnInit {
  private apiService = inject(ApiService);
  
  produtos: any[] = [];
  currentIndex: number = 0;
  currentProduct: any = null;

  ngOnInit() {
    this.apiService.getProducts().subscribe((res: any) => {
      this.produtos = res;
      if (this.produtos.length > 0) {
        this.currentProduct = this.produtos[this.currentIndex];
      }
    });
  }

  nextProduct() {
    if (this.currentIndex < this.produtos.length - 1) {
      this.currentIndex++;
      this.currentProduct = this.produtos[this.currentIndex];
    }
  }

  prevProduct() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.currentProduct = this.produtos[this.currentIndex];
    }
  }
}