import { Routes } from '@angular/router';
import { ProductComponent } from './components/product/product.component';

export const routes: Routes = [
  { path: 'todo', component: ProductComponent },  // matches /products
  { path: '', redirectTo: 'products', pathMatch: 'full' }, // redirect home
  { path: '**', redirectTo: 'products' } // fallback for unknown paths
];
