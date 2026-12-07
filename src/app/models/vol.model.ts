export type StatutVol = 'A_L_HEURE' | 'RETARDE' | 'ANNULE';

export interface Vol {
  id: number;
  numero: string;
  depart: string;
  arrivee: string;
  date: string;      // format ISO, ex. "2027-01-15T10:30:00"
  prix: number;
  statut: StatutVol;
}