import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { ReceptType } from "../types/ReceptType";
import { getReceptek } from "../services/ReceptService";

interface ReceptContextType {
  receptekLista: ReceptType[];
  load: boolean;
  error: string | null;
  refreshReceptek: () => void;
}

const ReceptContext = createContext<ReceptContextType | undefined>(undefined);

export function ReceptProvider({ children }: { children: ReactNode }) {
  const [receptekLista, setReceptekLista] = useState<ReceptType[]>([]);
  const [load, setLoad] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    setLoad(true);
    getReceptek()
      .then((data) => {
        if (isCurrent) {
          setReceptekLista(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (isCurrent) {
          const message =
            err instanceof Error
              ? err.message
              : "Nem sikerült betölteni az adatokat!";
          setError(message);
        }
      })
      .finally(() => {
        if (isCurrent) {
          setLoad(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [reloadKey]);

  const refreshReceptek = () => setReloadKey((key) => key + 1);

  return (
    <ReceptContext.Provider
      value={{ receptekLista, load, error, refreshReceptek }}
    >
      {children}
    </ReceptContext.Provider>
  );
}

export function useReceptContext() {
  const context = useContext(ReceptContext);
  if (context === undefined) {
    throw new Error("Csak a ReceptProvider-en belül használható");
  }
  return context;
}