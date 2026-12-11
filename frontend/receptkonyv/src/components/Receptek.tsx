import { useReceptContext } from "../contexts/ReceptContext";
import Recept from "./Recept";

function Receptek() {
  const { receptekLista, load, error } = useReceptContext();

  if (load) {
    return (
      <p>
        <i>Termékek betöltése</i>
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
      {receptekLista.map((recept) => {
        return <Recept recept={recept} key={recept.id} />;
      })}
    </>
  );

}

export default Receptek;