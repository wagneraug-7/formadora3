import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private apiUrl = 'https://fakestoreapi.com/products';

  constructor() { }

  getProducts(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}