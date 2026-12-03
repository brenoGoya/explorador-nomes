type ErroProps = {
  mensagem: string;
  onTentarDeNovo: () => void;
};

export function Erro({ mensagem, onTentarDeNovo }: Readonly<ErroProps>) {
  return (
    <div className="space-y-2 rounded-lg border border-zinc-200 p-4">
      <p className="text-sm text-zinc-500">
        Não foi possível carregar os dados ({mensagem}).
      </p>
      <button
        type="button"
        onClick={onTentarDeNovo}
        className="rounded-lg bg-zinc-900 px-3 py-1.5 text-sm text-white hover:bg-zinc-700"
      >
        Tentar de novo
      </button>
    </div>
  );
}
