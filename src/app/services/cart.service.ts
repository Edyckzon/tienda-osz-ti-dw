import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  cartItems = signal<CartItem[]>([]);
  isCartOpen = signal(false);

  // Cantidad total de productos en el globito
  totalItems = computed(() => 
    this.cartItems().reduce((acc, item) => acc + item.quantity, 0)
  );

  // PRECIO TOTAL (Suma precio * cantidad de cada item)
  totalPrice = computed(() => 
    this.cartItems().reduce((acc, item) => acc + (item.price * item.quantity), 0)
  );

  addToCart(product: Product) {
    this.cartItems.update(items => {
      const existing = items.find(i => i.id === product.id);
      if (existing) {
        return items.map(i => i.id === product.id 
          ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...items, { ...product, quantity: 1 }];
    });
    this.isCartOpen.set(true);
  }

  updateQuantity(id: number, change: number) {
    this.cartItems.update(items => items.map(i => {
      if (i.id === id) {
        const newQty = i.quantity + change;
        return { ...i, quantity: newQty > 0 ? newQty : 1 };
      }
      return i;
    }));
  }

  removeItem(id: number) {
    this.cartItems.update(items => items.filter(i => i.id !== id));
  }

  toggleCart() { this.isCartOpen.update(v => !v); }
}