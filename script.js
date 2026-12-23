// 1. PEDAL: alterna a abertura entre hardware e código

const abertura = document.querySelector("#inicio");
const botaoPisar = document.querySelector("#pisar");
const visorTitulo = document.querySelector("#visor-titulo");
const visorTexto = document.querySelector("#visor-texto");

botaoPisar.addEventListener("click", function () {
  // toggle coloca a classe se ela não existe e tira se existe.
  // Ele devolve true quando a classe foi colocada.
  const modoCodigo = abertura.classList.toggle("modo-codigo");

  if (modoCodigo) {
    visorTitulo.textContent = "Código";
    visorTexto.textContent = "O que estou aprendendo: Python, Java e web.";
  } else {
    visorTitulo.textContent = "Hardware";
    visorTexto.textContent = "Onde tenho mais prática: montar, formatar e consertar.";
  }
});


// 2. MINI CALCULADORA DE REDE

const controle = document.querySelector("#prefixo");

function calcularRede() {
  const prefixo = Number(controle.value);

  // Um endereço IPv4 tem 32 bits. Os que sobram do prefixo são dos aparelhos.
  // Tiramos 2 endereços: o da própria rede e o de broadcast.
  const hosts = 2 ** (32 - prefixo) - 2;

  // A máscara tem 4 partes de 8 bits cada
  const partes = [];
  for (let i = 0; i < 4; i++) {
    const bits = Math.min(8, Math.max(0, prefixo - i * 8));
    partes.push(256 - 2 ** (8 - bits));
  }

  document.querySelector("#valor-prefixo").textContent = "/" + prefixo;
  document.querySelector("#hosts").textContent = hosts.toLocaleString("pt-BR");
  document.querySelector("#mascara").textContent = partes.join(".");
}

controle.addEventListener("input", calcularRede);
calcularRede();
