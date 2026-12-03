type ListaFavoritosProps = {
  favoritos: string[];
  onComparar: (nome: string) => void;
  onRemover: (nome: string) => void;
};

export function ListaFavoritos({
  favoritos,
  onComparar,
  onRemover,
}: Readonly<ListaFavoritosProps>) {
  if (favoritos.length === 0) {
    return (
      <p className="text-sm text-zinc-500">
        Nenhum favorito ainda. Use ☆ ao lado de um nome na busca.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-zinc-100">
      {favoritos.map((nome) => (
        <li key={nome} className="flex items-center gap-4 py-2 text-sm">
          <span className="flex-1 font-medium capitalize">{nome}</span>
          <button
            type="button"
            onClick={() => onComparar(nome)}
            className="text-zinc-500 underline hover:text-zinc-900"
          >
            Comparar
          </button>
          <button
            type="button"
            onClick={() => onRemover(nome)}
            aria-label={`Remover ${nome} dos favoritos`}
            className="text-zinc-400 hover:text-zinc-900"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
