import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss'
})
export class Checkout {
  cartService = inject(CartService);
  private fb = inject(FormBuilder);

  checkoutForm = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    tarjeta: ['', [Validators.required, Validators.minLength(16), Validators.maxLength(16)]],
    direccion: ['', Validators.required]
  });

  procesarPago() {
    if (this.checkoutForm.valid) {
      alert(`¡Compra exitosa! Total pagado: S/. ${this.cartService.totalPrice()}`);
      this.cartService.cartItems.set([]); 
      this.checkoutForm.reset();
    } else {
      this.checkoutForm.markAllAsTouched();
    }
  }
}