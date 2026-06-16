// 1. Validação do formulário do projeto
const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event) {
    
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    /* Validações Obrigatórias */
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos do formulário.");
        return;
    }

    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Por favor, insira um e-mail com formato válido (exemplo: usuario@dominio.com).");
        return;
    }

    
    alert("Mensagem enviada com sucesso! (Simulação)");
    
    
    formulario.reset();
});

// Troca de Tema (Claro/Escuro)
const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", function() {
    
    document.body.classList.toggle("dark");
    
    
    if (document.body.classList.contains("dark")) {
        temaBtn.textContent = "☀️ Tema";
    } else {
        temaBtn.textContent = "🌙 Tema";
    }
});