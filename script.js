// Botão de contato
document.getElementById("btnContato").addEventListener("click", function() {
  alert("📧 Envie um email para: pedroata01.04@gmail.com");
});

// Alternar fundo para preto
document.getElementById("darkMode").addEventListener("click", function() {
  document.body.classList.add("dark-mode");
});

// Alternar fundo para branco
document.getElementById("lightMode").addEventListener("click", function() {
  document.body.classList.remove("dark-mode");
});

// Controle de fonte
let fontSize = 16; // tamanho inicial em px

document.getElementById("increaseFont").addEventListener("click", function() {
  fontSize += 2;
  document.body.style.fontSize = fontSize + "px";
});

document.getElementById("decreaseFont").addEventListener("click", function() {
  if (fontSize > 10) {
    fontSize -= 2;
    document.body.style.fontSize = fontSize + "px";
  }
});