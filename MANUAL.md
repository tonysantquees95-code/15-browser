# Manual — Velox

> Escrito para a Vetorial Tech. Não contém segredos: só diz ONDE ficam. Visão de todos os apps: Manual da Vetorial Tech (Drive).

Navegador com edições Gaming e Pro. Android (Kotlin) e Windows (Electron).

## Onde fica cada coisa
- Android: `app/` (`Apresentacao.kt`, `Tema.kt`, `Dormir.kt`, `AbasEnviadas.kt`). Windows: `windows/` (`main.js`, `tema.js`, `dormir.js`, `abasenviadas.js`, `ui/`).
- Dois códigos separados: regra mudou de um lado, mude do outro. Cuidado com `vgx.js` (rode `npm test` em `windows/`).


## Como voltar atrás se algo quebrar
- No GitHub: aba **Actions** mostra o fluxo vermelho; **Code › Commits** mostra o commit culpado; abra o commit e toque em **⋯ › Revert** (cria um commit novo que desfaz o anterior).
- O número da versão sempre sobe: a versão boa volta como número novo, nunca se republica um número antigo.
- Banco de dados e dados dos usuários não voltam com o código (migrações só andam para frente).

## Movimentações importantes
Uma linha por mudança que valha lembrar (a mais nova em cima). O Painel Dev também mostra os últimos commits automaticamente.

| Data | O que mudou | Onde |
| --- | --- | --- |
| 2026-12-09 | Retrofit visual "15 Browser" (inspirado no Firefox): nova aba com widgets e botão Personalizar, base Claro e logo VX claro; ramo `retrofit-15-browser`, ainda sem lançar | inicio.html, vgx.js, vgx.css, Tema.kt, windows/tema.js, main.js |
| 2026-12-07 | Nomes novos nos textos (Mayvis AI, Vlop Clean, RoyalHub) e teste `nomes.test.mjs` que barra nome antigo | textos do app, teste de nomes |
| 2026-12-02 | Nome visível passou de Velox para Vixial; pastas, pacotes, repositórios e instaladores não mudaram | textos do app, novidades |
| 2026-11-30 | Correção do menu: logo gigante cobria o título e o fechar (edição Pro); fundo do menu agora é sólido | painel.html, Apresentacao.kt |
| 2026-11-29 | Menu padrão da suíte (modelo: Painel Dev) no botão de menu | painel.html, MainActivity.kt, windows/ui/pop.* |
| 2026-11-29 | Ícones no lugar dos emojis; fundo padrão com a marca e botão de menu abaixo dela na tela inicial | `assets/inicio.html`, `assets/vgx.js`, `vgx.css`, `Tema.kt`, `windows/tema.js` |
| 2026-11-27 | Manual criado | `MANUAL.md` |
