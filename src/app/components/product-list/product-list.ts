import { Component, inject } from '@angular/core';
import { CATALOGO_PRODUCTOS } from '../../data/products.data';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
  productos: Product[] = CATALOGO_PRODUCTOS;

  cartService = inject(CartService);

  agregarAlCarrito(producto: Product) {
    this.cartService.addToCart(producto);
    console.log('Producto agregado, total ahora:', this.cartService.totalItems());
  }
}
