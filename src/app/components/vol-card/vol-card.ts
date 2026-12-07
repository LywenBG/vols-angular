import { Component, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Vol } from '../../models/vol.model';

@Component({
  selector: 'app-vol-card',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './vol-card.html',
  styleUrl: './vol-card.css',
})
export class VolCard {
  vol = input.required<Vol>();
}