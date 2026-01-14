import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../services/product.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product.component.html',
})
export class ProductComponent implements OnInit {

  products: Product[] = [];
  newProduct: Product = { name: '', price: 0, description: '' };
  editProductData: Product | null = null;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe(data => this.products = data);
  }

  addProduct(): void {
    if (!this.newProduct.name || !this.newProduct.price) return;
    this.productService.createProduct(this.newProduct).subscribe(() => {
      this.newProduct = { name: '', price: 0, description: '' };
      this.loadProducts();
    });
  }

  editProduct(product: Product): void {
    this.editProductData = { ...product }; // copy to avoid direct mutation
  }

  updateProduct(): void {
    if (!this.editProductData) return;
    this.productService.updateProduct(this.editProductData.id!, this.editProductData)
      .subscribe(() => {
        this.editProductData = null;
        this.loadProducts();
      });
  }

  cancelEdit(): void {
    this.editProductData = null;
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id).subscribe(() => {
      this.products = this.products.filter(p => p.id !== id);
    });
  }
}
