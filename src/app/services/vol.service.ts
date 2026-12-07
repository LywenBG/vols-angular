import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Vol } from '../models/vol.model';

@Injectable({ providedIn: 'root' })
export class VolService {
  private http = inject(HttpClient);
  private url = '/vols.json';

  getVols(): Observable<Vol[]> {
    return this.http.get<Vol[]>(this.url);
  }

  getVol(id: number): Observable<Vol | undefined> {
    return this.getVols().pipe(
      map(vols => vols.find(v => v.id === id))
    );
  }
}