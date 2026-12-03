import { useEffect, useState } from "react";

type Resposta<T> = {
  url: string | null;
  dados: T | null;
  erro: string | null;
};

export function useFetch<T>(url: string | null) {
  const [resposta, setResposta] = useState<Resposta<T>>({
    url: null,
    dados: null,
    erro: null,
  });
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    if (!url) return;

    const controle = new AbortController();

    fetch(url, { signal: controle.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<T>;
      })
      .then((dados) => setResposta({ url, dados, erro: null }))
      .catch((e: Error) => {
        if (e.name !== "AbortError")
          setResposta({ url, dados: null, erro: e.message });
      });

    return () => controle.abort();
  }, [url, tentativa]);

  function tentarDeNovo() {
    setResposta({ url: null, dados: null, erro: null });
    setTentativa((t) => t + 1);
  }

  const atual = resposta.url === url;

  return {
    dados: atual ? resposta.dados : null,
    erro: atual ? resposta.erro : null,
    carregando: !!url && !atual,
    tentarDeNovo,
  };
}
