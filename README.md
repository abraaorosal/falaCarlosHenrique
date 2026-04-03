# Fala Carlos

Fala Carlos é um aplicativo web gamificado para apoiar exercícios domésticos de fluência da fala com crianças. A proposta transforma a rotina em uma aventura com ilhas mágicas, missões diárias, XP, estrelinhas, badges e um mapa de progresso de 30 dias, com Carlos Henrique como personagem principal da jornada.

O projeto foi construído com `React + Vite`, `TypeScript`, `Tailwind CSS`, `Framer Motion`, `Zustand` e persistência local com `localStorage`, sem backend.

## Funcionalidades

- Mapa do mundo com 4 ilhas temáticas e desbloqueio progressivo por semana.
- Missão diária com plano de 30 dias e 12 exercícios guiados.
- Tela de exercício com timer por passo, animações e dica para o adulto.
- Sistema de XP, níveis, estrelinhas, streak e conquistas automáticas.
- Jornada em calendário com dias completos, parciais e detalhes por dia.
- Persistência completa no navegador com a chave `fala-carlos-state`.
- Deploy preparado para GitHub Pages com `gh-pages`.

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite no navegador.

## Como gerar build de produção

```bash
npm run build
npm run preview
```

## Como fazer deploy no GitHub Pages

1. Ajuste o `base` em [`vite.config.ts`](/Users/abraaohenrique/Desktop/Programas/Fala_Heroi/vite.config.ts) se o repositório tiver outro nome.
2. Gere a build:

```bash
npm run build
```

3. Publique:

```bash
npm run deploy
```

## Estrutura principal

- [`src/App.tsx`](/Users/abraaohenrique/Desktop/Programas/Fala_Heroi/src/App.tsx): shell do app, navegação e modal de ajustes.
- [`src/pages/Home.tsx`](/Users/abraaohenrique/Desktop/Programas/Fala_Heroi/src/pages/Home.tsx): mapa do mundo e missão do dia.
- [`src/pages/Exercise.tsx`](/Users/abraaohenrique/Desktop/Programas/Fala_Heroi/src/pages/Exercise.tsx): missão de hoje e exercício ativo.
- [`src/pages/Rewards.tsx`](/Users/abraaohenrique/Desktop/Programas/Fala_Heroi/src/pages/Rewards.tsx): troféus e conquistas.
- [`src/pages/Progress.tsx`](/Users/abraaohenrique/Desktop/Programas/Fala_Heroi/src/pages/Progress.tsx): calendário de 30 dias.
- [`src/store/gameStore.ts`](/Users/abraaohenrique/Desktop/Programas/Fala_Heroi/src/store/gameStore.ts): estado global e persistência.
- [`src/data/exercises.ts`](/Users/abraaohenrique/Desktop/Programas/Fala_Heroi/src/data/exercises.ts): exercícios, plano diário, níveis e badges.

## Contexto clínico

Fala Carlos é um apoio lúdico para prática em casa com supervisão de um adulto. O app não substitui avaliação, diagnóstico nem acompanhamento com fonoaudiólogo. As orientações foram escritas para reforçar acolhimento, previsibilidade e feedback positivo, e não para corrigir a fala da criança de forma punitiva.

## Créditos

- Interface, fluxo e implementação desenvolvidos para o projeto Fala Carlos.
- Fontes: `Fredoka` e `Nunito` via Google Fonts.
- Sons sintéticos gerados com Web Audio API.
