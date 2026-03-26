import { Component, OnInit, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatCardModule
  ],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.scss']
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);

  // Selecionando os sinais do serviço
  products = this.productService.products;
  loading = this.productService.loading;

  displayedColumns: string[] = ['name', 'category', 'price', 'actions'];

  ngOnInit() {
    this.productService.loadProducts();
  }

  onDelete(id: number) {
    if (confirm('Deseja realmente excluir este produto?')) {
      this.productService.deleteProduct(id);
    }
  }
}
