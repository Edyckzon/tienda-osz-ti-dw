import { Routes } from '@angular/router';
import { ProductList } from './components/product-list/product-list';
import { Checkout } from './components/checkout/checkout';
import { Home } from './components/home/home';
import { Contact } from './components/contact/contact';
import { Register } from './components/register/register';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'tienda', component: ProductList },
  { path: 'checkout', component: Checkout },
  { path: 'contacto', component: Contact },
  { path: 'registro', component: Register },
  { path: '**', redirectTo: '' }
];
