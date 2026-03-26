import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product.model';
import { lastValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5118/api/products';

  products = signal<Product[]>([]);
  loading = signal<boolean>(false);

  async loadProducts() {
    this.loading.set(true);
    try {
      const data = await lastValueFrom(this.http.get<Product[]>(this.apiUrl));
      this.products.set(data);
    } finally {
      this.loading.set(false);
    }
  }

  async createProduct(product: Omit<Product, 'id'>) {
    const newProduct = await lastValueFrom(this.http.post<Product>(this.apiUrl, product));
    this.products.update(prev => [...prev, newProduct]);
  }

  async updateProduct(id: number, product: Product) {
    await lastValueFrom(this.http.put(`${this.apiUrl}/${id}`, product));
    this.products.update(prev => prev.map(p => p.id === id ? product : p));
  }

  async deleteProduct(id: number) {
    await lastValueFrom(this.http.delete(`${this.apiUrl}/${id}`));
    this.products.update(prev => prev.filter(p => p.id !== id));
  }
}
