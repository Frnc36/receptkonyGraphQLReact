import { useReceptContext } from "../contexts/ReceptContext";
import Recept from "./Recept";

function Receptek() {
  const { receptekLista, load, error } = useReceptContext();

  if (load) {
    return (
      <p>
        <i>Receptek betöltése...</i>
      </p>
    );
  }
  if (error) {
    return (
      <p>
        <i>{error}</i>
      </p>
    );
  }

  return (
    <>
      {receptekLista.map((recept) => (
        <Recept recept={recept} key={recept.id} />
      ))}
    </>
  );
}

export default Receptek;