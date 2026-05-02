import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {

  private fb = inject(FormBuilder);

  contactForm = this.fb.group({
    nombre: ['', Validators.required],
    asunto: ['', Validators.required],
    mensaje: ['', [Validators.required, Validators.minLength(10)]]
  });

  enviar() {
    if (this.contactForm.valid) {
      alert('Mensaje enviado. OSZ TechZone te contactará pronto.');
      this.contactForm.reset();
    }
  }
}
