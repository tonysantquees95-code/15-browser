# 15 Browser

[![GitHub stars](https://img.shields.io/github/stars/tonysantquees95-code/15-browser?style=social)](https://github.com/tonysantquees95-code/15-browser/stargazers)

⭐ **Curtiu? Deixe uma estrela!** Sou o Toni, desenvolvedor vibecode solo da Vetorial Tech — cada estrela ajuda a divulgar meu trabalho e meus projetos. Obrigado!

⭐ **Liked it? Leave a star!** I'm Toni, a solo vibecode developer behind Vetorial Tech — every star helps spread the word about my work and projects. Thank you!

## English

Vetorial Tech browser for Android and Windows with a gaming look: tabs, ad/tracker blocking, fully customizable visuals, private tab and downloads.


Navegador da Vetorial Tech para Android e Windows, com visual gamer: abas, bloqueio de anúncios e rastreadores, visual todo personalizável (cores, bases, foto de fundo, pacotes de ícones, ícones próprios na barra de baixo), atalhos com logos das marcas, aba anônima, site para computador e downloads.

- Usa o WebView do Android (mesmo motor do Chrome); não é uma cópia nem usa marca ou arte de outro navegador.
- Kotlin, sem bibliotecas além do Android. Compila só no GitHub Actions (`Gerar APK`).
- O APK é assinado com a chave permanente guardada no servidor da Vetorial Tech (`.github/assinar-apk.sh`), para cada versão instalar por cima da anterior.

## Limites conhecidos

- Extensões do Chrome não rodam no WebView.
- Aba anônima: não guarda histórico nem cache e apaga os cookies quando a última anônima fecha (o WebView divide os cookies entre as abas).
- Bloqueio de anúncios por lista de domínios (cobre menos que um bloqueador completo).

## Personalização

- **Gaveta lateral** (botão do painel): Abas, Jogo, Visual, Fundo, Barra e Mais, com trilho de ícones.
- **Foto de fundo**: da galeria, por link https ou buscando na internet (segure o dedo numa imagem e escolha "Usar como fundo do 15 Browser").
- **Sites no tema**: as páginas ficam transparentes e mostram o seu fundo, em vez de uma tela preta ou branca.
- **Barra de baixo**: três pacotes de ícones (linha, grossa, duplo) e foto própria em cada botão.
- **Vlop Clean**: o botão "Abrir" na gaveta lança o Vlop Clean (`tech.vetorial.vindex`) se estiver instalado; PDF baixado também pode abrir nele.

## 15 Browser para Windows

Pasta `windows/`: navegador desktop (Electron/Chromium) com abas, barra de favoritos, página inicial igual à do Android, downloads, histórico, busca na página, zoom, restaurar abas, bloqueio de anúncios (motor do Ghostery), cofre de senhas cifrado com senha mestra (AES-256 + scrypt), extensões da Chrome Web Store, permissões por site, fundo/transparência e sincronização de favoritos pelo Vetorial ID. Compila no GitHub Actions (`Gerar 15 Browser para Windows`) e publica o instalador e a versão portátil em Releases (`windows-1.N`).
Atalhos: Ctrl+T nova aba, Ctrl+W fecha, Ctrl+L endereço, Ctrl+D favoritar, Ctrl+J downloads, F5 recarrega.
