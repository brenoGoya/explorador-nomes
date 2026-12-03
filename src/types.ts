export type Frequencia = {
  periodo: string;
  frequencia: number;
};

export type ItemRanking = {
  nome: string;
  frequencia: number;
  ranking: number;
};

export type NomeFrequencia = {
  nome: string;
  sexo: string | null;
  localidade: string;
  res: Frequencia[];
};

export type Ranking = {
  sexo: string | null;
  localicade: string;
  res: ItemRanking[];
};
