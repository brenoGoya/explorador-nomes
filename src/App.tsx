import { useState } from "react";
import { FormBusca } from "./components/FormBusca";
import { Carregando } from "./components/Carregando";
import { Erro } from "./components/Erro";
import { GraficoDecadas } from "./components/GraficoDecadas";
import { RankingDecada } from "./components/RankingDecada";
import { ListaFavoritos } from "./components/ListaFavoritos";
import { useFetch } from "./hooks/useFetch";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { NomeFrequencia } from "./types";

const API = "https://servicodados.ibge.gov.br/api/v2/censos/nomes";

type Tela = "busca" | "ranking" | "favoritos";

export default function App() {
  const [nomes, setNomes] = useState<string[]>([]);
  const [tela, setTela] = useState<Tela>("busca");
  const [favoritos, setFavoritos] = useLocalStorage<string[]>("favoritos", []);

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

  function alternarFavorito(nome: string) {
    setFavoritos((fs) =>
      fs.includes(nome) ? fs.filter((f) => f !== nome) : [...fs, nome],
    );
  }

  function compararFavorito(nome: string) {
    adicionarNome(nome);
    setTela("busca");
  }

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6 text-zinc-900">
      <h1 className="text-3xl font-bold">Explorador de Nomes</h1>

      <nav className="flex gap-2">
        {(["busca", "ranking", "favoritos"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTela(t)}
            className={`rounded-full px-3 py-1 text-sm capitalize transition ${
              tela === t
                ? "bg-zinc-900 text-white"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            {t}
          </button>
        ))}
      </nav>

      {tela === "busca" && (
        <>
          <FormBusca onBuscar={adicionarNome} />

          {nomes.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {nomes.map((n) => (
                <li
                  key={n}
                  className="flex items-center gap-1 rounded-full border border-zinc-200 px-3 py-1 text-sm"
                >
                  <button
                    type="button"
                    onClick={() => alternarFavorito(n)}
                    aria-label={
                      favoritos.includes(n)
                        ? `Desfavoritar ${n}`
                        : `Favoritar ${n}`
                    }
                    className="text-zinc-400 hover:text-zinc-900"
                  >
                    {favoritos.includes(n) ? "★" : "☆"}
                  </button>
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
        </>
      )}

      {tela === "ranking" && <RankingDecada />}

      {tela === "favoritos" && (
        <ListaFavoritos
          favoritos={favoritos}
          onComparar={compararFavorito}
          onRemover={alternarFavorito}
        />
      )}
    </main>
  );
}
