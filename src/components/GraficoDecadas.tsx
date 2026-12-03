import type { NomeFrequencia } from "../types";

const PERIODOS = [
  "1930[",
  "[1930,1940[",
  "[1940,1950[",
  "[1950,1960[",
  "[1960,1970[",
  "[1970,1980[",
  "[1980,1990[",
  "[1990,2000[",
  "[2000,2010[",
];
const CORES = ["bg-zinc-900", "bg-sky-500", "bg-orange-500"];

function rotulo(periodo: string) {
  return periodo === "1930[" ? "<1930" : periodo.slice(1, 5);
}

function frequencia(nome: NomeFrequencia, periodo: string) {
  return nome.res.find((r) => r.periodo === periodo)?.frequencia ?? 0;
}

type GraficoDecadasProps = {
  dados: NomeFrequencia[];
};

export function GraficoDecadas({ dados }: Readonly<GraficoDecadasProps>) {
  const maximo = Math.max(
    ...dados.flatMap((n) => n.res.map((r) => r.frequencia)),
  );

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap gap-4 text-sm">
        {dados.map((n, i) => (
          <span key={n.nome} className="flex items-center gap-1.5">
            <span className={`size-3 rounded-sm ${CORES[i]}`} />
            <span>{n.nome}</span>
          </span>
        ))}
      </div>

      <div className="flex h-56 items-end gap-2 border-b border-zinc-200">
        {PERIODOS.map((p) => (
          <div key={p} className="flex h-full flex-1 items-end gap-0.5">
            {dados.map((n, i) => (
              <div
                key={n.nome}
                title={`${n.nome} · ${rotulo(p)}: ${frequencia(n, p).toLocaleString("pt-BR")}`}
                className={`flex-1 rounded-t ${CORES[i]}`}
                style={{ height: `${(frequencia(n, p) / maximo) * 100}%` }}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="flex gap-2 text-center text-xs text-zinc-500">
        {PERIODOS.map((p) => (
          <span key={p} className="flex-1">
            {rotulo(p)}
          </span>
        ))}
      </div>
    </section>
  );
}
