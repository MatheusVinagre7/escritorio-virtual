// Sala 2D generica: 12 agentes ficticios (Agente 1 a Agente 12).
const agentes = Array.from({length: 12}, (_, i) => ({
  id: i + 1,
  nome: "Agente " + (i + 1),
  funcao: i % 2 === 0 ? "Planejamento" : "Confiabilidade",
  x: 40 + (i % 4) * 140,
  y: 150 + Math.floor(i / 4) * 90,
  cor: ["#e63946","#457b9d","#2a9d8f","#e9c46a","#9b5de5","#f15bb5","#00bbf9","#fee440","#00f5d4","#f1fa8c","#ffb703","#fb8500"][i]
}));
const sala = document.getElementById("agentes");
const painelTitulo = document.getElementById("painel-titulo");
const painelTexto = document.getElementById("painel-texto");
const status = document.getElementById("status");
let selecionado = null;
function desenhar(){
  sala.innerHTML = "";
  agentes.forEach(a => {
    const b = document.createElement("button");
    b.className = "agente" + (selecionado === a ? " selecionado" : "");
    b.style.left = a.x + "px"; b.style.top = a.y + "px";
    b.innerHTML = '<span class="corpo" style="background:' + a.cor + '"></span><br>' + a.nome;
    b.addEventListener("click", () => selecionar(a));
    sala.appendChild(b);
  });
}
function selecionar(a){
  selecionado = a;
  painelTitulo.textContent = a.nome;
  painelTexto.textContent = "Função: " + a.funcao + ". Posição: x=" + a.x + ", y=" + a.y + ".";
  desenhar();
}
function mover(dx, dy){
  if (!selecionado) { status.textContent = "Selecione um agente primeiro."; return; }
  selecionado.x = Math.max(0, Math.min(596, selecionado.x + dx));
  selecionado.y = Math.max(0, Math.min(356, selecionado.y + dy));
  selecionar(selecionado);
}
document.querySelectorAll("[data-move]").forEach(btn => {
  btn.addEventListener("click", () => {
    const d = {up:[0,-16],down:[0,16],left:[-16,0],right:[16,0]}[btn.dataset.move];
    mover(d[0], d[1]);
  });
});
document.addEventListener("keydown", e => {
  const map = {ArrowUp:[0,-16],ArrowDown:[0,16],ArrowLeft:[-16,0],ArrowRight:[16,0]};
  if (map[e.key]) { e.preventDefault(); mover(map[e.key][0], map[e.key][1]); }
});
desenhar();
