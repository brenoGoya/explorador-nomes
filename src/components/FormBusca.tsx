import { useState, type SubmitEvent } from "react";

type FormBuscaProps = {
  onBuscar: (nome: string) => void;
};

export function FormBusca({ onBuscar }: Readonly<FormBuscaProps>) {
  const [texto, setTexto] = useState("");

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const nome = texto.trim().toLowerCase();
    if (nome === "") return;
    onBuscar(nome);
    setTexto("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Digite um nome"
        aria-label="Nome para buscar"
        className="flex-1 rounded-lg border border-zinc-200 px-3 py-2 focus:outline-2 focus:outline-zinc-900"
      />
      <button
        type="submit"
        className="rounded-lg bg-zinc-900 px-4 py-2 font-medium text-white transition hover:bg-zinc-700 active:scale-95"
      >
        Buscar
      </button>
    </form>
  );
}
