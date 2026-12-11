export interface KategoriaType {
  id: string | number;
  nev: string;
}

export interface ReceptType {
  id: string | number;
  nev: string;
  kat_id: string | number;
  kep_eleresi_ut: string;
  leiras: string;
  created_at?: string;
  kategoria?: KategoriaType;
}

export interface CreateReceptInput {
  nev: string;
  kat_id: string | number;
  kep_eleresi_ut?: string;
  leiras: string;
}