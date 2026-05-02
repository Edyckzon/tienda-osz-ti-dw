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
  // Cargamos la base de datos falsa
  productos: Product[] = CATALOGO_PRODUCTOS;

  // Inyectamos el servicio aquí también
  cartService = inject(CartService);

  agregarAlCarrito(producto: Product) {
    // Usamos el servicio para agregar el producto
    this.cartService.addToCart(producto);
    console.log('Producto agregado, total ahora:', this.cartService.totalItems());
  }
}
