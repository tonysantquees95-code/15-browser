# Manual — 15 Browser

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
| 2026-12-30 | O Linux passa a sair sozinho a cada mudança do app do computador na main (`linux-1.N`), só depois de instalar o .deb e abrir o app no teste; o pacote agora leva a página inicial (`preparar.js`). A atualização por dentro escolhe a publicação do próprio sistema: Windows, .deb (pede a senha) ou AppImage (troca o próprio arquivo) | `.github/workflows/gerar-linux.yml`, `windows/atualizador.js`, `windows/main.js` |
| 2026-12-26 | Visual Brasa: base e cor "brasa" (vermelho #FA1F3D + coral #FF7A45 sobre #0B0A0E) viram o padrão da edição Gaming; tema de fábrica antigo salvo sem `tv` passa para a Brasa uma vez (`tv=2` no tema); marca e ícone 15 no lugar do VX; no computador a barra de endereço fica em cima por padrão (`ajustes.barraEmbaixo` volta ao formato antigo) | `windows/tema.js`, `Tema.kt`, `assets/vgx.js` (BASES, CORES, PRESETS, LETRAS), `Visual.kt` (LogoVgx), `res/drawable/ic_velox_frente.xml`, `windows/build/icon.*`, `windows/main.js` (alturaBarra, topoPaginas), `windows/ui/barra.css` (body.em-cima) |
| 2026-12-15 | Revisão geral de CSS/UI/UX: variáveis iguais nos dois apps (`--c1`/`--neon`, cores de estado `--ok`/`--erro`/`--perigo`, `--alvo`), foco visível, ✓ em opção escolhida, cantos cortados com borda, `prefers-reduced-motion`, desfoque desligado com animações off, `style=""` do painel virou classes | `app/src/main/assets/vgx.css`, `inicio.html`, `painel.html`, `windows/ui/*.css` |
| 2026-12-11 | Auditoria lote 1: APK sai com `assembleRelease` (não depurável; mesma chave permanente, instala por cima; asset continua `Velox.apk` na transição) e o teste de segurança barra `assembleDebug`/`debuggable` e exceção com trecho vazio. Atualizadores (Windows e Android) só aceitam URL `github.com/tonysantquees95-code/(15-browser\|velox-gaming-search)/releases/download/...` com asset conhecido (nomes antigo e novo), SHA-256 obrigatório e reconferido antes de instalar. Electron: abas internas com trava de navegação + sandbox ligado + ponte IPC só nos canais conhecidos. Links da página de apps e README com os nomes novos | `.github/workflows/gerar-apk.yml`, `windows/teste/seguranca.test.mjs`, `windows/atualizador.js`, `Atualizador.kt`, `windows/main.js`, `windows/preload.js`, `assets/apps.html`, `README.md` |
| 2026-12-09 | Retrofit visual "15 Browser" (inspirado no Firefox): nova aba com widgets e botão Personalizar, base Claro e logo VX claro; ramo `retrofit-15-browser`, ainda sem lançar | inicio.html, vgx.js, vgx.css, Tema.kt, windows/tema.js, main.js |
| 2026-12-07 | Nomes novos nos textos (Mayvis AI, Vlop Clean, RoyalHub) e teste `nomes.test.mjs` que barra nome antigo | textos do app, teste de nomes |
| 2026-12-02 | Nome visível passou de Velox para Vixial; pastas, pacotes, repositórios e instaladores não mudaram | textos do app, novidades |
| 2026-11-30 | Correção do menu: logo gigante cobria o título e o fechar (edição Pro); fundo do menu agora é sólido | painel.html, Apresentacao.kt |
| 2026-11-29 | Menu padrão da suíte (modelo: Painel Dev) no botão de menu | painel.html, MainActivity.kt, windows/ui/pop.* |
| 2026-11-29 | Ícones no lugar dos emojis; fundo padrão com a marca e botão de menu abaixo dela na tela inicial | `assets/inicio.html`, `assets/vgx.js`, `vgx.css`, `Tema.kt`, `windows/tema.js` |
| 2026-11-27 | Manual criado | `MANUAL.md` |
