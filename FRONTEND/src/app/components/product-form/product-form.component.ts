import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatSnackBarModule
  ],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.scss']
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private snackBar = inject(MatSnackBar);

  productForm: FormGroup;
  isEditMode = signal(false);
  productId = signal<number | null>(null);

  constructor() {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      price: [0, [Validators.required, Validators.min(0.01)]],
      category: ['']
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.productId.set(+id);
      this.loadProduct(+id);
    }
  }

  private loadProduct(id: number) {
    const product = this.productService.products().find(p => p.id === id);
    if (product) {
      this.productForm.patchValue(product);
    } else {
      // Se não estiver no cache (Signals), carregar da API se necessário
      // Para este exemplo simples, assumimos que está no estado global ou voltamos
      this.router.navigate(['/']);
    }
  }

  async onSubmit() {
    if (this.productForm.valid) {
      const productData = this.productForm.value;
      try {
        if (this.isEditMode()) {
          await this.productService.updateProduct(this.productId()!, { ...productData, id: this.productId()! });
        } else {
          await this.productService.createProduct(productData);
        }
        this.snackBar.open('Produto salvo com sucesso!', 'Fechar', { duration: 3000 });
        this.router.navigate(['/']);
      } catch (error) {
        this.snackBar.open('Erro ao salvar produto.', 'Fechar', { duration: 3000 });
      }
    }
  }
}
