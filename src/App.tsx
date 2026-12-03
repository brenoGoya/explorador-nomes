import { useState } from "react";
import { FormBusca } from "./components/FormBusca";
import { useFetch } from "./hooks/useFetch";
import type { NomeFrequencia } from "./types";

const API = "https://servicodados.ibge.gov.br/api/v2/censos/nomes";

export default function App() {
  const [nome, setNome] = useState<string | null>(null);
  const url = nome ? `${API}/${encodeURIComponent(nome)}` : null;
  const busca = useFetch<NomeFrequencia[]>(url);

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6 text-zinc-900">
      <h1 className="text-3xl font-bold">Explorador de Nomes</h1>
      <FormBusca onBuscar={setNome} />
      <pre className="text-xs">{JSON.stringify(busca, null, 2)}</pre>
    </main>
  );
}
