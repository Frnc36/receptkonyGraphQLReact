import type { ReceptType } from "../types/ReceptType";

interface ReceptProps {
  recept: ReceptType;
}

function Recept({ recept }: ReceptProps) {
  return (
    <div>
      <p>ID: {recept.id}</p>
      <p>Név: {recept.nev}</p>
      <p>Kategória: {recept.kategoria?.nev ?? recept.kat_id}</p>
      <p>Leírás: {recept.leiras}</p>
      {recept.kep_eleresi_ut && (
        <img src={recept.kep_eleresi_ut} alt={recept.nev} />
      )}
      {recept.created_at && <p>Létrehozva: {recept.created_at}</p>}
    </div>
  );
}

export default Recept;
