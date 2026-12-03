import { useState } from "react";
import { FormBusca } from "./components/FormBusca";
import { Carregando } from "./components/Carregando";
import { Erro } from "./components/Erro";
import { GraficoDecadas } from "./components/GraficoDecadas";
import { useFetch } from "./hooks/useFetch";
import type { NomeFrequencia } from "./types";

const API = "https://servicodados.ibge.gov.br/api/v2/censos/nomes";

export default function App() {
  const [nomes, setNomes] = useState<string[]>([]);
  const url =
    nomes.length > 0
      ? `${API}/${nomes.map((n) => encodeURIComponent(n)).join("|")}`
      : null;
  const busca = useFetch<NomeFrequencia[]>(url);

  function adicionarNome(nome: string) {
    setNomes((ns) => (ns.includes(nome) ? ns : [...ns, nome].slice(-3)));
  }

  function removerNome(nome: string) {
    setNomes((ns) => ns.filter((n) => n !== nome));
  }

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6 text-zinc-900">
      <h1 className="text-3xl font-bold">Explorador de Nomes</h1>
      <FormBusca onBuscar={adicionarNome} />

      {nomes.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {nomes.map((n) => (
            <li
              key={n}
              className="flex items-center gap-1 rounded-full border border-zinc-200 px-3 py-1 text-sm"
            >
              <span>{n}</span>
              <button
                type="button"
                onClick={() => removerNome(n)}
                aria-label={`Remover ${n}`}
                className="text-zinc-400 hover:text-zinc-900"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      {busca.carregando && <Carregando />}
      {busca.erro && (
        <Erro mensagem={busca.erro} onTentarDeNovo={busca.tentarDeNovo} />
      )}
      {busca.dados?.length === 0 && (
        <p className="text-sm text-zinc-500">
          Nenhum resultado para "{nomes.join(", ")}".
        </p>
      )}
      {busca.dados && busca.dados.length > 0 && (
        <GraficoDecadas dados={busca.dados} />
      )}
    </main>
  );
}
