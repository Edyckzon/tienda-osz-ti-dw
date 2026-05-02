import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
private fb = inject(FormBuilder);

  regForm = this.fb.group({
    user: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    pass: ['', [Validators.required, Validators.minLength(6)]]
  });

  registrar() {
    if (this.regForm.valid) {
      alert('¡Cuenta creada con éxito! Bienvenido a la zona segura.');
    }
  }
}
