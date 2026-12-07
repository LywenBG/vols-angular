import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { VolService } from '../../services/vol.service';
import { VolCard } from '../../components/vol-card/vol-card'

@Component({
  selector: 'app-vol-list',
  imports: [VolCard],
  templateUrl: './vol-list.html',
  styleUrl: './vol-list.css',
})
export class VolList {
  private volService = inject(VolService);

  vols = toSignal(this.volService.getVols(), { initialValue: [] });
  filtre = signal('');

  volsFiltres = computed(() => {
    const f = this.filtre().toLowerCase();
    return this.vols().filter(v =>
      v.depart.toLowerCase().includes(f) || v.arrivee.toLowerCase().includes(f)
    );
  });
}