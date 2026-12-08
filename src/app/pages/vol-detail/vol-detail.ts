import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { VolService } from '../../services/vol.service';
import { Reservation } from '../../components/reservation/reservation';

@Component({
  selector: 'app-vol-detail',
  imports: [RouterLink, CurrencyPipe, DatePipe, Reservation],
  templateUrl: './vol-detail.html',
  styleUrl: './vol-detail.css',
})
export class VolDetail {
  private route = inject(ActivatedRoute);
  private volService = inject(VolService);

  private id = Number(this.route.snapshot.paramMap.get('id'));
  vol = toSignal(this.volService.getVol(this.id));

  placesReservees = signal(0);

  onReservee(passagers: number) {
    this.placesReservees.update(p => p + passagers);
  }
}