//#[Fillable(['nev', 'kat_id', 'kep_eleresi_ut', 'leiras'])]

export interface ReceptType {
  id: number;
  nev: string;
  kat_id: number;
  kep_eleresi_ut: string;
  leiras: string;
}