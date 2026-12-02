const raiz = document.documentElement;
const salvo = localStorage.getItem("tema");

if (salvo) {
  raiz.dataset.tema = salvo;
} else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
  raiz.dataset.tema = "claro";
}

document.getElementById("tema").addEventListener("click", () => {
  const novo = raiz.dataset.tema === "claro" ? "escuro" : "claro";
  raiz.dataset.tema = novo;
  localStorage.setItem("tema", novo);
});

document.getElementById("ano").textContent = new Date().getFullYear();
