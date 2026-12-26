// Ponte entre as telas do próprio 15 Browser (barra, ajustes, downloads, histórico, pop, game bar,
// diálogo) e o processo principal. Só os canais que essas telas usam de verdade: nada de canal livre,
// para uma página que parar numa tela interna não alcançar comandos que não são dela.
const { contextBridge, ipcRenderer } = require("electron");

const ENVIAR = new Set([
  "abrir-favorito", "abrir-interna", "ancoras", "avancar", "barra-pronta", "busca", "busca-fechar",
  "buscador", "chave", "download-abrir", "download-cancelar", "download-limpar", "download-pasta",
  "download-vindex", "favorito", "fechar-aba", "historico:abrir", "historico:apagar", "historico:limpar",
  "inicio", "ir", "jogo:acao", "menu-mais", "modo-gamer", "mostrar-aba", "mostrar-arquivo", "nova-aba",
  "nova-anonima", "pop-abrir", "pop-fechar", "pop:acao", "pop:fechar", "pop:pronto", "pop:renomear",
  "pop:sub", "posicao-gamebar", "recarregar", "renomear-favorito", "transparencia", "voltar",
]);
const CHAMAR = new Set([
  "ajustes:bloqueio", "ajustes:buscar-fotos", "ajustes:continuar", "ajustes:dormir", "ajustes:escolher-fundo",
  "ajustes:estado", "ajustes:barra-embaixo", "ajustes:favoritos-barra", "ajustes:remover-fundo", "ajustes:rolagem", "ajustes:sobre",
  "ajustes:sync-itens", "ajustes:tema", "atu:baixar", "atu:estado", "atu:instalar", "atu:procurar",
  "cofre:abrir", "cofre:apagar", "cofre:copiar", "cofre:criar", "cofre:revelar", "cofre:travar", "cofre:trocar",
  "downloads-lista", "ext:alternar", "ext:instalar", "ext:pasta", "ext:remover", "historico:lista",
  "sites:remover", "sync:agora", "sync:entrar", "sync:sair",
]);
const OUVIR = new Set([
  "abrir-busca", "atu:estado", "aviso", "busca-resultado", "downloads", "estado", "fechar-busca",
  "focar-endereco", "jogo:estado", "jogo:medidas", "pop:estado", "tema",
]);

contextBridge.exposeInMainWorld("velox", {
  enviar: (canal, ...a) => { if (ENVIAR.has(canal) || /^dialogo:\d+$/.test(canal)) ipcRenderer.send(canal, ...a); },
  chamar: (canal, ...a) => (CHAMAR.has(canal) ? ipcRenderer.invoke(canal, ...a) : Promise.reject(new Error("canal não permitido"))),
  ouvir: (canal, fn) => { if (OUVIR.has(canal)) ipcRenderer.on(canal, (_e, ...a) => fn(...a)); },
});
