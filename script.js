document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Funcionalidade de Curtidas ---
  const likeButtons = document.querySelectorAll(".btn-like");

  likeButtons.forEach((button) => {
    let count = 0;
    const countDisplay = button.nextElementSibling;

    button.addEventListener("click", () => {
      count++;
      countDisplay.textContent = `${count} ${count === 1 ? 'curtida' : 'curtidas'}`;
    });
  });

  // --- 2. Painel de Acessibilidade: Controle do Tamanho da Fonte ---
  let currentFontSize = 16;
  const btnIncrease = document.getElementById("btn-font-increase");
  const btnDecrease = document.getElementById("btn-font-decrease");

  btnIncrease.addEventListener("click", () => {
    if (currentFontSize < 24) { // limite máximo
      currentFontSize += 2;
      document.body.style.fontSize = `${currentFontSize}px`;
    }
  });

  btnDecrease.addEventListener("click", () => {
    if (currentFontSize > 12) { // limite mínimo
      currentFontSize -= 2;
      document.body.style.fontSize = `${currentFontSize}px`;
    }
  });

  // --- 3. Painel de Acessibilidade: Modo Escuro (Dark Mode) ---
  const btnDarkMode = document.getElementById("btn-dark-mode");

  btnDarkMode.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
});