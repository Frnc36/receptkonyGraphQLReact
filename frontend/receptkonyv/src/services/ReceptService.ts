const GRAPHQL_URL = "http://127.0.0.1:8000/graphql";

async function sendGraphQL(query, variables = {}) {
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

  return json.data;
}

// Kategóriák lekérése a legördülőhöz
export async function getKategoriak() {
  const query = `
    query GetKategoriak {
      kategoriak {
        id
        nev
      }
    }
  `;

  const data = await sendGraphQL(query);
  return data.kategoriak;
}

// Receptek lekérése a kategória nevével együtt
export async function getReceptek() {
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

  const data = await sendGraphQL(query);
  return data.receptek;
}

// Új recept létrehozása változókkal
export async function createRecept(receptAdat) {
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
        created_at
        kategoria {
          id
          nev
        }
      }
    }
  `;

  const data = await sendGraphQL(mutation, receptAdat);
  return data.createRecept;
}

// Recept törlése ID alapján
export async function deleteRecept(id) {
  const mutation = `
    mutation DeleteRecept($id: ID!) {
      deleteRecept(id: $id) {
        id
      }
    }
  `;

  await sendGraphQL(mutation, { id });
}
