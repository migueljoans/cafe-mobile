// ==========================================================
// tema.js - modo claro / escuro
// Fica no <head> para o tema valer antes da tela aparecer (sem piscar).
// Usa o tema salvo; se não houver, usa o tema do celular.
// ==========================================================

let temaAtual = localStorage.getItem("tema") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro");

document.documentElement.dataset.tema = temaAtual; // o CSS lê este atributo

// Quando a página carrega, liga o botão: cada clique troca o tema e salva
document.addEventListener("DOMContentLoaded", function () {
  document.querySelector("#btn-tema").addEventListener("click", function () {
    temaAtual = temaAtual === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = temaAtual;
    localStorage.setItem("tema", temaAtual);
  });
});
