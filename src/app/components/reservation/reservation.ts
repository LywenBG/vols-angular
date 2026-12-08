import { Component, inject, input, signal, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Vol } from '../../models/vol.model';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation {
  vol = input.required<Vol>();
  reservee = output<number>();
  private fb = inject(FormBuilder);

  form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    passagers: [1, [Validators.required, Validators.min(1), Validators.max(9)]],
  });

  confirmation = signal('');

  reserver() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { nom, passagers } = this.form.getRawValue();
    const total = passagers * this.vol().prix;
    this.confirmation.set(`Merci ${nom} : ${passagers} place(s) réservée(s) pour ${total} €.`);
    this.reservee.emit(passagers);
    this.form.reset();
  }
}