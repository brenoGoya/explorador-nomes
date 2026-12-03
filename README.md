# Explorador de Nomes do Brasil

Aplicação que mostra como a popularidade de nomes mudou ao longo das décadas,
com dados do Censo 2010 da API de Nomes do IBGE.
Atividade 3 da disciplina Tecnologias para Interfaces de Aplicações Web (IFTM).

## Tema visual

Minimalista em preto e branco: fundo branco, textos e botões em tons de zinco
(`zinc`) e nenhuma cor de destaque na interface. As únicas cores aparecem nas
barras da comparação, para diferenciar os nomes: preto, azul (`sky-500`) e
laranja (`orange-500`).

## Tecnologias

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- API de Nomes do IBGE

## Como executar

    npm install
    npm run dev

## Funcionalidades

- Busca por nome com formulário controlado
- Gráfico de barras por década feito com `div` e Tailwind, com altura proporcional
- Comparação de até 3 nomes, com uma cor por nome
- Ranking dos nomes mais frequentes por década e sexo
- Favoritos salvos no navegador e removíveis
- Estados de carregando (skeleton), erro com "tentar de novo" e lista vazia

## Hooks

- **useFetch<T>**: busca dados de uma URL e devolve `dados`, `erro`, `carregando`
  e `tentarDeNovo`. Cancela a requisição anterior com `AbortController` quando a URL muda.
- **useLocalStorage<T>**: funciona como o `useState`, mas salva o valor no
  `localStorage` para ele continuar disponível depois de recarregar a página.

## Componentes

- **FormBusca**: formulário controlado que envia o nome digitado ao App.
- **GraficoDecadas**: desenha as barras por década de cada nome comparado.
- **RankingDecada**: selects de década e sexo que mudam a URL da busca do ranking.
- **ListaFavoritos**: lista os favoritos, com opções de comparar e remover.
- **Carregando**: bloco animado exibido enquanto os dados chegam.
- **Erro**: mensagem de erro com o botão "Tentar de novo".

## Autor

Breno Goya — Análise e Desenvolvimento de Sistemas
