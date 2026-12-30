// Primeira abertura (tour → permissões explicadas → termos) e "O que há de novo".
// REGRA: toda mudança que altere o que o app faz ou como se usa ganha uma linha em NOVIDADES, com id = o maior id + 1.
// A tela mostra só o que a pessoa ainda não viu, então não depende do número da versão.
const VERSAO_DOS_TERMOS = 3;

const TOUR = [
  { icone: "foguete", titulo: "Bem-vindo ao 15 Browser", texto: "O navegador da Vetorial Tech: rápido, com bloqueio de anúncios, em duas edições (Gaming e Pro).\n\nPasse pelas telas para conhecer as funções. Você pode rever tudo em Ajustes › Sobre o 15 Browser." },
  { icone: "escudo", titulo: "Bloqueio de anúncios", texto: "O 15 Browser barra anúncios e rastreadores sozinho e mostra quantos bloqueou. Dá para desligar em Ajustes." },
  { icone: "abas", titulo: "Abas, anônima e favoritos", texto: "A setinha ao lado da primeira aba liga as abas verticais e organiza as guias; o menu dos três pontinhos tem tela dividida e captura de tela. Abra várias abas (Ctrl+T), use a aba anônima quando quiser e guarde seus sites favoritos na barra para voltar rápido. O menu também coloca a página aberta na área de trabalho, como um aplicativo." },
  { icone: "cofre", titulo: "Cofre de senhas", texto: "O 15 Browser oferece guardar logins e preenche para você. O cofre fica protegido neste computador (senha mestra) e só sincroniza se você ligar." },
  { icone: "globo", titulo: "Enviar aba, traduzir e abas dormindo", texto: "No menu dos três pontinhos, envie a página que você está vendo para o outro aparelho e traduza para o português com um clique. O 15 Browser também põe para dormir as abas paradas, para poupar memória: elas ficam apagadas na barra e voltam sozinhas quando você abre." },
  { icone: "documento", titulo: "PDF direto no Vlop Clean", texto: "Baixou um PDF? Na lista de downloads, clique em “Abrir no Vlop Clean” (se o Vlop Clean estiver instalado) para ler, anotar e preencher." },
  { icone: "gamer", titulo: "Modo gamer", texto: "O modo gamer deixa uma barra de atalhos discreta enquanto você joga no navegador, com medidor de desempenho." },
  { icone: "nuvem", titulo: "Sincronização", texto: "O 15 Browser é grátis e pede o seu Vetorial ID (você cria na hora, se não tiver). Com ele, favoritos, tema e (se quiser) senhas vão com você para os seus outros aparelhos." },
  { icone: "atualizar", titulo: "Sempre atualizado", texto: "O 15 Browser procura versão nova sozinho, pergunta antes de instalar e, depois de atualizar, mostra o que mudou." }
];

// Apresentação da primeira abertura no padrão da suíte (vetorial-kit): 5 passos. O TOUR completo fica em Ajustes › Sobre.
const GUIA = [
  { icone: "foguete", titulo: "Bem-vindo ao 15 Browser", texto: "O navegador da Vetorial Tech: rápido e com bloqueio de anúncios. Você pode rever todas as funções em Ajustes › Sobre o 15 Browser." },
  { icone: "escudo", titulo: "Anúncios, abas e senhas", texto: "Ele barra anúncios e rastreadores sozinho, tem abas verticais, aba anônima e favoritos, e guarda seus logins num cofre protegido por senha mestra." },
  { icone: "nuvem", titulo: "Vetorial ID e sincronização", texto: "O 15 Browser é grátis e pede o seu Vetorial ID. Com ele, favoritos, tema e (se quiser) senhas vão para os seus outros aparelhos." },
  { icone: "atualizar", titulo: "Sempre atualizado", texto: "Ele procura versão nova sozinho, mostra a barra do download e você escolhe a hora de instalar." },
  { icone: "cofre", titulo: "Permissões", texto: "O Windows não pede permissões extras. Câmera, microfone e localização só valem para um site quando você permite, e dá para mudar nos Ajustes." },
];

const PERMISSOES = "O 15 Browser pede o mínimo, e só na hora em que você usa a função:\n\n" +
  "• Microfone e câmera — só quando um site que você abriu pedir (videochamada, por exemplo). Antes, o 15 Browser pergunta se você permite aquele site.\n\n" +
  "• Localização e notificações — só se um site pedir, e sempre com a sua autorização. O próprio 15 Browser só mostra um aviso quando chega uma aba enviada do seu celular.\n\n" +
  "⬇️ Downloads — os arquivos baixados vão para a pasta Downloads, e a instalação de uma versão nova do 15 Browser sempre pergunta antes.\n\n" +
  "O Windows não exige permissões extras para o 15 Browser. Você pode mudar o que cada site pode usar nos Ajustes.";

const TERMOS = [
  ["1. O que é o 15 Browser", "O 15 Browser é um navegador gratuito da Vetorial Tech. Para usar, é preciso entrar com o seu Vetorial ID (a conta única da Vetorial Tech, grátis e criada na hora). Nesta fase ele está em testes (beta): pode ter erros e mudar sem aviso."],
  ["2. Navegação e sites", "Os sites que você abre são de terceiros, com regras próprias. A Vetorial Tech não controla o conteúdo deles. O bloqueio de anúncios reduz, mas não elimina, rastreadores e riscos."],
  ["3. Privacidade", "O histórico, os favoritos e o cofre ficam no seu computador. Só são enviados à sua conta Vetorial ID se você ligar a sincronização, e apenas o que você escolher sincronizar. A aba anônima não grava histórico. Se você enviar uma aba para o outro aparelho, o endereço e o título dela ficam guardados na sua conta por até 7 dias. Se clicar em “Traduzir para o português”, o endereço da página é enviado ao Google Tradutor."],
  ["4. Senhas", "O cofre guarda logins protegidos neste computador. Se você esquecer a senha mestra, a Vetorial Tech não consegue recuperá-los."],
  ["5. Permissões dos sites", "Câmera, microfone e localização só são liberados para um site quando você permite. Você pode revogar quando quiser."],
  ["6. Garantias", "O 15 Browser é oferecido como está, sem garantia de funcionamento contínuo. A Vetorial Tech não se responsabiliza por perdas decorrentes do uso nem por conteúdo de sites."],
  ["7. Mudanças", "Estes termos podem mudar. Quando mudarem, o 15 Browser pede que você aceite de novo antes de continuar."],
];

const NOVIDADES = [
  { id: 1, data: "2026-11-14", tipo: "novo", titulo: "Apresentação e novidades", texto: "Na primeira abertura o 15 Browser mostra as funções, explica as permissões e pede o aceite dos termos. Depois de cada atualização, esta tela conta o que mudou." },
  { id: 2, data: "2026-11-14", tipo: "melhoria", titulo: "Caixas no visual do 15 Browser", texto: "Os avisos e perguntas do 15 Browser (apresentação, atualização, escolha de login) agora abrem na janelinha com o visual do app, e não mais na caixa cinza do Windows." },
  { id: 3, data: "2026-11-14", tipo: "melhoria", titulo: "Engrenagem nos Ajustes", texto: "A engrenagem de Ajustes agora é uma engrenagem de verdade, não mais parecida com um sol." },
  { id: 4, data: "2026-11-15", tipo: "melhoria", titulo: "Seletores no visual do 15 Browser", texto: "As caixas de marcar, as barras deslizantes e as listas de escolha dos Ajustes agora usam as cores e o formato do tema, no lugar do azul e branco padrão do sistema." },
  { id: 5, data: "2026-11-15", tipo: "novo", titulo: "Luz do logo com a cor que você quiser", texto: "Em Ajustes › Tema você escolhe a luz que corre em volta das letras do 15 Browser: a padrão, RGB (muda de cor), branca ou uma cor de sua escolha. Vale no celular e no computador." },
  { id: 6, data: "2026-11-15", tipo: "melhoria", titulo: "Tema igual ao do celular", texto: "Nos Ajustes do Windows agora dá para escolher o estilo dos atalhos da página inicial e o quanto escurecer a foto de fundo, como já era no celular." },
  { id: 7, data: "2026-11-15", tipo: "novo", titulo: "Renomear favoritos e ícone do site", texto: "Clique com o botão direito em um favorito para trocar o nome e deixar curtinho. Agora cada favorito também mostra o ícone do site na frente do nome, para achar mais rápido." },
  { id: 8, data: "2026-11-15", tipo: "novo", titulo: "Downloads em várias partes", texto: "Quando o site aceita, o 15 Browser baixa o arquivo em várias partes ao mesmo tempo, o que ajuda muito em sites que limitam a velocidade de cada conexão. Se o site não aceitar, o download continua normal, sem você precisar fazer nada." },
  { id: 9, data: "2026-11-15", tipo: "correcao", titulo: "Zoom com Ctrl e a roda do mouse", texto: "Segurar o Ctrl e girar a roda do mouse (ou os dois dedos no touchpad) agora aproxima e afasta a página, como nos outros navegadores. O tradutor automático do Chromium também foi desligado." },
  { id: 10, data: "2026-11-15", tipo: "melhoria", titulo: "Abrir arquivo e abrir pasta nos downloads", texto: "Na lista de downloads recentes, cada arquivo pronto agora tem os botões Abrir e Abrir pasta, para você escolher entre abrir na hora ou só ver onde ele ficou. A caixinha de renomear favorito também foi arrumada." },
  { id: 11, data: "2026-11-15", tipo: "correcao", titulo: "Sem tela branca ao abrir um site", texto: "Ao abrir um favorito ou fazer uma pesquisa, a tela de antes continua até o site novo estar pronto, sem piscar branco. Enquanto carrega, uma barrinha aparece embaixo da aba, nas cores do tema." },
  { id: 12, data: "2026-11-15", tipo: "novo", titulo: "Abas verticais e ações de abas", texto: "A setinha ao lado da primeira aba abre um menu para ligar as abas verticais (a lista de abas fica na lateral), organizar as guias por site, pesquisar entre as abas abertas e reabrir as fechadas. Atalho: Ctrl+Shift+A." },
  { id: 13, data: "2026-11-15", tipo: "novo", titulo: "Tela dividida e captura de tela", texto: "No menu dos três pontinhos agora tem Tela dividida (duas páginas lado a lado) e Captura de tela (também com Ctrl+Shift+S): a imagem é copiada e guardada na pasta Imagens\\Velox." },
  { id: 14, data: "2026-11-15", tipo: "melhoria", titulo: "Ajustes em página com menu lateral", texto: "Os ajustes agora têm um menu à esquerda com as seções (Privacidade, Tema, Senhas e outras) e um campo para pesquisar, como nas configurações de um navegador moderno." },
  { id: 15, data: "2026-11-15", tipo: "melhoria", titulo: "Atualização com barra de download", texto: "Ao achar uma versão nova, o 15 Browser avisa, você escolhe baixar e acompanha a barra de download em Ajustes › Atualizações. Quando terminar, é você quem escolhe a hora de instalar. É o mesmo jeito da Valeny AI." },
  { id: 16, data: "2026-11-15", tipo: "correcao", titulo: "Barra de carregamento embaixo do nome da aba", texto: "A barrinha de carregamento das abas agora corre por baixo do nome, sem ficar na mesma linha e sem mexer no visual do nome." },
  { id: 17, data: "2026-11-16", tipo: "correcao", titulo: "Janela de salvar senha sem botão cortado", texto: "No aviso “Salvar senha?”, o botão Salvar aparecia cortado. Agora os botões ficam bem encaixados e dá para ler e tocar em todos." },
  { id: 18, data: "2026-11-17", tipo: "novo", titulo: "Vetorial ID obrigatório", texto: "O 15 Browser continua 100% grátis, mas agora pede o seu Vetorial ID ao abrir. Se ainda não tem, crie na hora, na própria janelinha. A conta é uma só para todos os apps da Vetorial Tech." },
  { id: 19, data: "2026-11-17", tipo: "novo", titulo: "Recuperar a senha sem e-mail", texto: "Ao criar o Vetorial ID você define uma senha de recuperação de 6 números e uma pergunta secreta. Se esquecer a senha, toque em Esqueci a senha na tela de entrada, escolha um dos dois jeitos e crie a senha nova." },
  { id: 20, data: "2026-11-20", tipo: "novo", titulo: "Página como aplicativo na área de trabalho", texto: "No menu dos três pontinhos, toque em “Colocar a página na área de trabalho”. Você escolhe o nome e se o atalho fica na área de trabalho ou no Menu Iniciar. Ele abre a página direto no 15 Browser, com o ícone do próprio site." },
  { id: 21, data: "2026-11-21", tipo: "novo", titulo: "Feedback e relato de erros", texto: "Em Ajustes › Sobre o 15 Browser há agora Enviar feedback e Reportar um erro: conte o que achou, avise quando algo não funcionou e responda uma pesquisa rápida de 1 minuto. O 15 Browser está em fase de testes (beta) e cada relato ajuda a melhorar." },
  { id: 22, data: "2026-11-24", tipo: "novo", titulo: "15 Browser Gaming e 15 Browser Pro", texto: "O 15 Browser agora tem duas edições no mesmo app. Gaming é o visual de jogo, com neon, luz no logo e fundo animado. Pro é limpo e direto, sem brilho nem animações, ideal para o trabalho. Quem instala escolhe na primeira abertura, e todos podem trocar quando quiser em Ajustes › Tema › Edição do 15 Browser. A troca aplica as cores e o estilo da edição, e você ainda pode ajustar o que quiser depois." },
  { id: 23, data: "2026-11-25", tipo: "melhoria", titulo: "Bloqueio de anúncios mais forte", texto: "O 15 Browser agora usa a lista completa do motor de bloqueio, que também esconde avisos de cookies e pedidos de notificação, além dos anúncios e rastreadores. Dá para ver o motor em uso em Ajustes › Privacidade e bloqueio." },
  { id: 24, data: "2026-11-25", tipo: "novo", titulo: "Abas dormindo", texto: "A aba que ficou parada em segundo plano pelo tempo que você escolher (15 minutos é o padrão) é esvaziada para liberar memória e volta sozinha quando você abre. Ela fica em itálico e apagada na barra. Nunca dorme a aba que toca som, carrega, é anônima ou está na tela. Em Ajustes › Desempenho você liga, desliga e escolhe o tempo, e vê quantos MB foram liberados." },
  { id: 25, data: "2026-11-25", tipo: "novo", titulo: "Enviar aba para o outro aparelho", texto: "No menu dos três pontinhos, clique em “Enviar esta aba para o outro aparelho”. A página chega no 15 Browser do celular (e a do celular chega aqui) em instantes, com um aviso, e fica em “Abas enviadas para você” no menu. Precisa estar com o Vetorial ID entrado nos dois." },
  { id: 26, data: "2026-11-25", tipo: "novo", titulo: "Abrir PDF no Vindexial", texto: "Na lista de downloads, todo PDF baixado ganha o botão “Abrir no Vindexial” (se o Vindexial estiver instalado) para ler, anotar e preencher formulários." },
  { id: 27, data: "2026-11-25", tipo: "novo", titulo: "Traduzir página", texto: "No menu dos três pontinhos, clique em “Traduzir para o português” para ver o site traduzido. Clique em “Ver a página original” para voltar. O endereço da página é enviado ao Google Tradutor só quando você pede." },
  { id: 28, data: "2026-11-26", tipo: "correcao", titulo: "Abas e botões de volta", texto: "Depois da última atualização, as abas lá em cima e os botões de baixo (voltar, avançar, início, recarregar e ajustes) podiam não aparecer. Já voltaram ao normal." },
  { id: 29, data: "2026-11-29", tipo: "melhoria", titulo: "Ícones no lugar dos emojis", texto: "A apresentação, as permissões, a escolha de edição e o cadeado do endereço agora usam ícones no visual do 15 Browser, no lugar dos emojis." },
  { id: 30, data: "2026-11-29", tipo: "melhoria", titulo: "Visual novo na tela inicial", texto: "O menu aberto pelo canto agora segue o padrão da suíte, com grupos e atalhos. No celular e no computador, a tela inicial tem a marca no canto com o botão do menu logo abaixo, e a logo do 15 Browser virou o fundo padrão. Quem já escolheu outro fundo continua com ele; dá para trocar em Visual (Android) ou Ajustes › Tema (Windows)." },
  { id: 31, data: "2026-12-02", tipo: "melhoria", titulo: "O Velox agora é 15 Browser", texto: "Nome novo, mesmo app: sua conta e o que você já guardou continuam iguais." },
  { id: 32, data: "2026-12-09", tipo: "novo", titulo: "Visual mais limpo e fácil de personalizar", texto: "A nova aba ficou mais limpa, com a busca e os atalhos no topo, e ganhou widgets (relógios, foco e lista de tarefas). O botão Personalizar muda edição, base, cor e fundo sem abrir os ajustes. Também chegou a base Claro e a marca VX em versão clara." },
  { id: 33, data: "2026-12-11", tipo: "correcao", titulo: "Atualização e telas internas mais protegidas", texto: "O 15 Browser agora só aceita atualização vinda da publicação oficial do próprio app e confere o arquivo antes de instalar. As telas internas (ajustes, downloads e histórico) também ficaram fechadas: nenhum site consegue usar os comandos delas." },
  { id: 34, data: "2026-12-15", tipo: "melhoria", titulo: "Visual revisado: seleção, foco e leitura", texto: "Revisão do visual, no celular e no computador: a opção escolhida agora aparece com fundo e ✓, os botões e os textos pequenos ficaram maiores, quem usa teclado vê onde está o foco, os cantos recortados mantêm a borda inteira e, com as animações desligadas, o app fica mais leve (sem o desfoque do vidro). Ele também respeita o \"reduzir movimento\" do sistema." },
  { id: 35, data: "2026-12-26", tipo: "melhoria", titulo: "Telas no padrão da suíte", texto: "O que há de novo, a apresentação da primeira abertura e a atualização seguem o mesmo padrão de todos os apps da Vetorial, nas cores do seu tema: cada novidade com o selo Novo, Melhorou ou Corrigido, a apresentação em 5 passos e a barra do download antes de você escolher instalar. A apresentação também deixou de mostrar novidades antigas como se fossem passos." },
  { id: 36, data: "2026-12-26", tipo: "melhoria", titulo: "Visual novo: Brasa e ícone 15", texto: "O 15 Browser ganhou um visual novo: uma cor só, o vermelho do ícone com coral, sobre um fundo grafite. No computador, o endereço e os botões passaram para cima, logo abaixo das abas, como nos outros navegadores; quem preferir a barra embaixo liga em Ajustes. O ícone e a marca agora mostram 15 no lugar das letras antigas. Quem usava as cores de fábrica passa para a Brasa; as outras bases e cores continuam em Ajustes." },
  { id: 37, data: "2026-12-30", tipo: "correcao", titulo: "Atualização por dentro no Linux", texto: "No Linux o 15 Browser agora procura a versão feita para Linux, mostra a barra do download e instala: o pacote .deb pede a sua senha e o AppImage troca o próprio arquivo. A página inicial também passou a vir dentro do pacote do Linux." }
];

// Regras e rótulos do vetorial-kit (cópia em vetorial-kit/, a mesma lógica de todos os apps da suíte).
const kit = require("./vetorial-kit/nucleo.js");
const ROTULO = kit.ROTULO_NOVIDADE;
const ultimoId = (lista = NOVIDADES) => kit.ultimoId(lista);
/** O que a pessoa ainda não viu, da mais nova para a mais antiga. */
const novasDesde = (visto, lista = NOVIDADES) => kit.novasDesde(visto, lista);
/** Para a janelinha desenhar os cartões com os selos Novo / Melhorou / Corrigido. */
const cartoesDasNovidades = (itens) => itens.map((n) => ({ tipo: n.tipo, rotulo: ROTULO[n.tipo] || n.tipo, titulo: n.titulo, texto: n.texto }));
/** Precisa mostrar a apresentação (tour + permissões + termos)? */
const precisaApresentar = (a) => (a && a.termosAceitos) !== VERSAO_DOS_TERMOS || !(a && a.tourVisto);
const textoDasNovidades = (itens) => itens.map((n) => `[${ROTULO[n.tipo] || n.tipo}] ${n.titulo}\n${n.texto}`).join("\n\n");
const textoDosTermos = () => TERMOS.map(([t, c]) => `${t}\n${c}`).join("\n\n");

module.exports = { VERSAO_DOS_TERMOS, TOUR, GUIA, PERMISSOES, cartoesDasNovidades, TERMOS, NOVIDADES, ROTULO, ultimoId, novasDesde, precisaApresentar, textoDasNovidades, textoDosTermos };
