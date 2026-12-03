export type Frequencia = {
  periodo: string;
  frequencia: number;
};

export type NomeFrequencia = {
  nome: string;
  sexo: string | null;
  localidade: string;
  res: Frequencia[];
};
