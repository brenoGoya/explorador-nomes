import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import type { Ranking } from "../types";
import { Carregando } from "./Carregando";
import { Erro } from "./Erro";

const API = "https://servicodados.ibge.gov.br/api/v2/censos/nomes/ranking";
const DECADAS = [1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000];

type Sexo = "todos" | "F" | "M";

export function RankingDecada() {
  const [decada, setDecada] = useState(1990);
  const [sexo, setSexo] = useState<Sexo>("todos");

  const filtroSexo = sexo === "todos" ? "" : `&sexo=${sexo}`;
  const url = `${API}?decada=${decada}${filtroSexo}`;
  const ranking = useFetch<Ranking[]>(url);
  const itens = ranking.dados?.[0]?.res ?? [];

  const campo = "rounded-lg border border-zinc-200 px-3 py-2 text-sm";

  return (
    <section className="space-y-4">
      <div className="flex gap-2">
        <select
          value={decada}
          onChange={(e) => setDecada(Number(e.target.value))}
          aria-label="Década"
          className={campo}
        >
          {DECADAS.map((d) => (
            <option key={d} value={d}>
              Década de {d}
            </option>
          ))}
        </select>
        <select
          value={sexo}
          onChange={(e) => setSexo(e.target.value as Sexo)}
          aria-label="Sexo"
          className={campo}
        >
          <option value="todos">Todos</option>
          <option value="F">Feminino</option>
          <option value="M">Masculino</option>
        </select>
      </div>

      {ranking.carregando && <Carregando />}
      {ranking.erro && (
        <Erro mensagem={ranking.erro} onTentarDeNovo={ranking.tentarDeNovo} />
      )}
      {ranking.dados && itens.length === 0 && (
        <p className="text-sm text-zinc-500">
          Nenhum nome encontrado para esta década.
        </p>
      )}

      {itens.length > 0 && (
        <ol className="divide-y divide-zinc-100">
          {itens.map((item) => (
            <li
              key={item.nome}
              className="flex items-center gap-4 py-2 text-sm"
            >
              <span className="w-6 text-right text-zinc-400">
                {item.ranking}
              </span>
              <span className="flex-1 font-medium">{item.nome}</span>
              <span className="text-zinc-500">
                {item.frequencia.toLocaleString("pt-BR")}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
