import { Component, inject } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonList 
} from '@ionic/angular/standalone';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonList
  ],
})
export class Tab3Page {
  private apiService = inject(ApiService);
  produtos: any[] = [];
  mostrarLista: boolean = false;

  carregarProdutos() {
    if (this.produtos.length === 0) {
      // Adicionado (res: any) aqui também
      this.apiService.getProducts().subscribe((res: any) => {
        this.produtos = res;
        this.mostrarLista = true;
      });
    } else {
      this.mostrarLista = true;
    }
  }

  suprimirLista() {
    this.mostrarLista = false;
  }
}