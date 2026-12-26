(function () {
  var def = {};
  try { def = JSON.parse(decodeURIComponent(location.hash.slice(1))); } catch (e) { def = {}; }
  var $ = function (id) { return document.getElementById(id); };
  $("t").textContent = def.titulo || "15 Browser"; $("x").textContent = def.texto || "";
  // ícones em traço (24x24), os mesmos desenhos do 15 Browser no celular
  var ICONES = {
    foguete: '<path d="M12 3Q17 7 16 15H8Q7 7 12 3Z"/><path d="M8 12L5 16v2l3-2M16 12l3 4v2l-3-2M12 18v3M12 9h.01"/>',
    escudo: '<path d="M12 3l7 3v5q0 7-7 10-7-3-7-10V6Z"/><path d="M9 12l2 2 4-4"/>',
    abas: '<path d="M8 8h12v12H8ZM4 16V4h12"/>',
    cofre: '<path d="M5 10.5h14V20H5ZM8 10.5V8c0-5.3 8-5.3 8 0v2.5M12 14v2.5"/>',
    globo: '<circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="4" ry="8.5"/><path d="M3.5 12h17"/>',
    documento: '<path d="M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6"/>',
    gamer: '<path d="M7 8h10q4 0 4 4v2c0 3-4 4-6 1l-1-1h-4l-1 1c-2 3-6 2-6-1v-2q0-4 4-4ZM8 10.5v3M6.5 12h3M16 11.5h.01M18 13h.01"/>',
    nuvem: '<path d="M7 18c-5 0-5-7 0-7 1-6 9-6 10-1 5 0 5 8 0 8Z"/>',
    atualizar: '<path d="M19 12a7 7 0 1 1-2-5M19 4v4h-4"/>'
  };
  if (Object.prototype.hasOwnProperty.call(ICONES, def.icone)) {
    var s = document.createElement("span");
    s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONES[def.icone] + "</svg>";
    $("t").insertBefore(s.firstChild, $("t").firstChild);
  }
  // "O que há de novo" no padrão da suíte (vetorial-kit): um cartão por novidade com o selo Novo / Melhorou / Corrigido
  if (Array.isArray(def.novidades) && def.novidades.length) {
    var lista = document.createElement("ul"); lista.className = "novidades";
    def.novidades.forEach(function (n) {
      var li = document.createElement("li");
      var selo = document.createElement("span"); selo.className = "selo selo-" + (["novo", "melhoria", "correcao"].indexOf(n.tipo) >= 0 ? n.tipo : "novo"); selo.textContent = n.rotulo || "";
      var b = document.createElement("b"); b.textContent = n.titulo || "";
      var p = document.createElement("p"); p.textContent = n.texto || "";
      li.appendChild(selo); li.appendChild(b); li.appendChild(p); lista.appendChild(li);
    });
    $("x").parentNode.insertBefore(lista, $("x").nextSibling);
    document.body.classList.add("com-novidades");
  }
  var campos = def.campos || [], botoes = def.botoes || [{ id: "ok", rotulo: "OK", primario: true }];
  campos.forEach(function (c) {
    var l = document.createElement("label"); l.textContent = c.rotulo; l.htmlFor = "c-" + c.id;
    var i = document.createElement("input"); i.type = c.tipo === "password" ? "password" : "text"; i.id = "c-" + c.id; i.autocomplete = "off"; if (c.valor) i.value = c.valor;
    $("campos").appendChild(l); $("campos").appendChild(i);
  });
  function responder(botao) {
    var valores = {}; campos.forEach(function (c) { valores[c.id] = $("c-" + c.id).value; });
    window.velox.enviar("dialogo:" + def.id, { botao: botao, valores: valores });
  }
  botoes.forEach(function (b) {
    var e = document.createElement("button"); e.textContent = b.rotulo; if (b.primario) e.className = "p";
    e.onclick = function () { responder(b.id); }; $("botoes").appendChild(e);
  });
  var primeiro = campos.length ? $("c-" + campos[0].id) : null;
  if (primeiro) { primeiro.focus(); primeiro.select(); }
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") { var p = botoes.filter(function (b) { return b.primario; })[0]; if (p) responder(p.id); }
    if (ev.key === "Escape") responder("cancelar");
  });
})();
