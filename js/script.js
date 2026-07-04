// =======================
// MATRIX
// =======================

const canvas = document.getElementById("matrix");

if (canvas) {
  const ctx = canvas.getContext("2d");

  function ajustarTela() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  ajustarTela();
  window.addEventListener("resize", ajustarTela);

  const letras = "01HTMLCSSJAVASCRIPT<>@#$%";
  const array = letras.split("");

  const fontSize = 14;
  let columns = canvas.width / fontSize;

  let drops = [];

  function iniciarDrops() {
    columns = canvas.width / fontSize;
    drops = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = 1;
    }
  }

  iniciarDrops();
  window.addEventListener("resize", iniciarDrops);

  function draw() {
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "hotpink";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
      const text = array[Math.floor(Math.random() * array.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      drops[i]++;
    }
  }

  setInterval(draw, 35);
}

// =======================
// VALIDAÇÃO
// =======================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formContato");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || email === "" || mensagem === "") {
      alert("Preencha todos os campos!");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Digite um email válido!");
      return;
    }

    alert("Mensagem enviada com sucesso!");
    form.reset();
  });
});

// =======================
// BOTÃO TOPO
// =======================

window.addEventListener("scroll", () => {
  const btn = document.getElementById("btnTopo");
  if (btn) {
    btn.style.display = window.scrollY > 200 ? "block" : "none";
  }
});

function voltarTopo() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// =======================
// EFEITO SPA (APPLE)
// =======================

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.remove("fade-out");
});

document.querySelectorAll("a").forEach(link => {
  if (link.href.includes(window.location.origin)) {
    link.addEventListener("click", function(e) {
      e.preventDefault();

      const destino = this.href;
      document.body.classList.add("fade-out");

      setTimeout(() => {
        window.location.href = destino;
      }, 400);
    });
  }
});

// EFEITO SUAVE ENTRE PÁGINAS

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.remove("fade-out");
});

document.querySelectorAll("a").forEach(link => {
  if (link.href.includes(window.location.origin)) {
    link.addEventListener("click", function(e) {
      if (this.target !== "_blank") {
        e.preventDefault();

        const destino = this.href;
        document.body.classList.add("fade-out");

        setTimeout(() => {
          window.location.href = destino;
        }, 400);
      }
    });
  }
});