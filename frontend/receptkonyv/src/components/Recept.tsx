import type { ReceptType } from "../types/ReceptType";

interface ReceptProps {
  recept: ReceptType;
}

function Recept({ recept }: ReceptProps) {
  return (
    <div>
      <p>ID: {recept.id}</p>
      <p>Név: {recept.nev}</p>
      <p>Leírás: {recept.leiras}</p>
      <p>Kategória_id: {recept.kat_id}</p>
      <img src={recept.kep_eleresi_ut} alt={recept.nev} />
    </div>
  );
}

export default Recept;