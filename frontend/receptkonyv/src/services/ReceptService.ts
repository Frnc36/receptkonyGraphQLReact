import type { CreateReceptInput, KategoriaType, ReceptType } from "../types/ReceptType";

const GRAPHQL_URL = "http://127.0.0.1:8000/graphql";

async function sendGraphQL<T>(
  query: string,
  variables: Record<string, unknown> = {}
): Promise<T> {
  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`Hálózati hiba (${response.status})`);
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data as T;
}

export async function getKategoriak(): Promise<KategoriaType[]> {
  const query = `
    query GetKategoriak {
      kategoriak {
        id
        nev
      }
    }
  `;

  const data = await sendGraphQL<{ kategoriak: KategoriaType[] }>(query);
  return data.kategoriak;
}

export async function getReceptek(): Promise<ReceptType[]> {
  const query = `
    query GetReceptek {
      receptek {
        id
        nev
        kat_id
        kep_eleresi_ut
        leiras
        created_at
        kategoria {
          id
          nev
        }
      }
    }
  `;

  const data = await sendGraphQL<{ receptek: ReceptType[] }>(query);
  return data.receptek;
}

export async function createRecept(receptAdat: CreateReceptInput): Promise<ReceptType> {
  const mutation = `
    mutation CreateRecept(
      $nev: String!
      $kat_id: ID!
      $kep_eleresi_ut: String
      $leiras: String!
    ) {
      createRecept(
        nev: $nev
        kat_id: $kat_id
        kep_eleresi_ut: $kep_eleresi_ut
        leiras: $leiras
      ) {
        id
        nev
        kat_id
        kep_eleresi_ut
        leiras
        kategoria {
          id
          nev
        }
      }
    }
  `;

  const data = await sendGraphQL<{ createRecept: ReceptType }>(mutation, {
    ...receptAdat,
    kat_id: String(receptAdat.kat_id),
    kep_eleresi_ut: receptAdat.kep_eleresi_ut ?? "",
  });

  return data.createRecept;
}

export async function deleteRecept(id: string | number): Promise<void> {
  const mutation = `
    mutation DeleteRecept($id: ID!) {
      deleteRecept(id: $id) {
        id
      }
    }
  `;

  await sendGraphQL(mutation, { id: String(id) });
}