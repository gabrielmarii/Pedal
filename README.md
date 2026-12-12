# PEDAL+ PERSONAL

> Sua bike. Seus caminhos. Sua evolução.

App privado de ciclismo, de uso exclusivamente pessoal (sem feed, seguidores, marketplace ou anúncios).
Prioridade Android, arquitetura compatível com iOS.

## Como rodar

```bash
npm install
npm run typecheck   # tsc --noEmit
npm test            # Jest (funções de estatística e formatação)
npx expo start      # Expo Go serve para a Etapa 1
```

> A partir da **Etapa 2** (GPS em segundo plano e mapas Mapbox) será necessário um *development build*
> (`npx expo run:android` ou EAS Build). O Expo Go não suporta localização em segundo plano nem o SDK do Mapbox.

## Decisões de arquitetura

| Tema | Escolha | Por quê |
|---|---|---|
| Framework | Expo SDK 58 + React Native + TypeScript estrito | Preferência do projeto; builds nativos quando necessário |
| Navegação | Expo Router (`src/app`), abas via `expo-router/js-tabs` | Rotas por arquivo; 5 abas com botão central PEDALAR |
| Dados | SQLite local (`expo-sqlite`), migrações por `PRAGMA user_version` | Funciona offline, sem conta e sem servidor |
| Sincronização | Supabase opcional, **só na Etapa 6** | Offline-first: o app nunca depende da nuvem para gravar |
| Mapas (Etapa 2) | Mapbox (token em `.env`) | Plano gratuito mensal; custos dependem do uso, a verificar antes de ativar |
| Clima (Etapa 5) | Open-Meteo | Dados reais, sem chave para uso pessoal |
| Domínio | `src/domain` com funções puras | Cálculos testáveis sem React nem banco |

## Estrutura

```
src/
  app/          rotas (Expo Router) — _layout.tsx raiz + (tabs)/
  components/   Screen, Card, StatCard, PrimaryButton, ProgressBar, EmptyState...
  db/           migrations.ts, repositories.ts
  domain/       types, stats (dashboard/recordes), format
  hooks/        useDashboard
  theme/        tema escuro (padrão) e claro, tokens
__tests__/      testes Jest
```

## Etapa 1 — o que está pronto

- Projeto Expo + TypeScript, navegação com 5 abas, tema escuro/claro (escolha salva localmente).
- Banco SQLite com tabelas `activities`, `track_points`, `goals`, `settings` e migrações.
- **Início**: distância hoje/semana/mês/ano/total, nº de pedaladas, tempo total, velocidade média
  (ponderada por tempo em movimento), velocidade máxima, elevação, calorias (estimativa), última pedalada,
  meta semanal e recordes pessoais — tudo calculado do histórico real; sem histórico, mostra estado vazio.
- **Histórico**: lista real das pedaladas salvas.
- **Minha bike**: alternar tema, definir/remover meta semanal (alimenta o painel) e aviso de privacidade.
- **Mapa** e **Pedalar** mostram um aviso honesto de que chegam na Etapa 2 (sem botões falsos).

Verificado: `tsc --noEmit` sem erros, 10 testes passando, `expo export` do bundle Android concluído.

## Privacidade (estado atual)

Todos os dados ficam **somente neste aparelho** (SQLite). Nada é enviado a serviços externos.
Chaves de API ficam em `.env` (veja `.env.example`), que nunca é versionado.

## O que ainda depende de configuração

- `EXPO_PUBLIC_MAPBOX_TOKEN` e `MAPBOX_DOWNLOADS_TOKEN` (Etapa 2).
- Development build para GPS em segundo plano.
- Supabase (URL e chave anon) somente se quiser sincronização (Etapa 6).
- Ícone e splash definitivos (ainda os do template).

## Próximas etapas

2) GPS + gravação + histórico + mapas · 3) estatísticas, metas, conquistas · 4) bikes, manutenção, gastos ·
5) viagens, explorador, clima, segurança · 6) assistente de IA, backup, sincronização, testes finais.
