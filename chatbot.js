// Enviar mensagem do chat
function enviarMensagem() {
    const perguntaInput = document.getElementById("pergunta");
    const pergunta = perguntaInput.value.trim();
    if (pergunta === "") return;

    adicionarMensagemUsuario(pergunta);
    perguntaInput.value = "";
    perguntaInput.focus();

    mostrarDigitando();

    // Busca resposta
    setTimeout(() => {
        fetch("chatbot_ajax.asp", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: "pergunta=" + encodeURIComponent(pergunta)
        })
        .then(r => r.text())
        .then(resposta => {
            esconderDigitando();
            adicionarRespostaBot(resposta);
        })
        .catch(() => {
            esconderDigitando();
            adicionarRespostaBot("Ocorreu um erro ao buscar a resposta.");
        });
    }, 3000);
}

function adicionarMensagemUsuario(msg) {
    const chatDiv = document.getElementById("chat");
    const novaMsg = document.createElement("div");
    novaMsg.className = "message user";
    novaMsg.innerHTML = "<span>Você:</span> " + escapeHtml(msg);
    chatDiv.appendChild(novaMsg);
    scrollParaFim();
}

function adicionarRespostaBot(msg) {
    const chatDiv = document.getElementById("chat");
    const novaMsg = document.createElement("div");
    novaMsg.className = "message bot";
    novaMsg.innerHTML = "<span>Chat HFB:</span> " + msg;
    chatDiv.appendChild(novaMsg);
    scrollParaFim();
}

function mostrarDigitando() {
    esconderDigitando();
    const chatDiv = document.getElementById("chat");
    const digitandoDiv = document.createElement("div");
    digitandoDiv.id = "typing";
    digitandoDiv.className = "message bot typing";
    digitandoDiv.innerHTML = "<span>Chat HFB:</span> <i>está digitando</i>";
    chatDiv.appendChild(digitandoDiv);
    scrollParaFim();
}

function esconderDigitando() {
    const typingDiv = document.getElementById("typing");
    if (typingDiv) typingDiv.remove();
}

function scrollParaFim() {
    const chatDiv = document.getElementById("chat");
    chatDiv.scrollTo({ top: chatDiv.scrollHeight, behavior: 'smooth' });
}

function limparConversa() {
    fetch("chatbot_clear.asp")
        .then(() => {
            const chatDiv = document.getElementById("chat");
            chatDiv.innerHTML = "<div class='message bot'><span>Chat HFB:</span> Olá! Me diga o que está procurando.</div>";
        });
}

// Press Enter envia mensagem
document.getElementById("pergunta").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        enviarMensagem();
    }
});

// Escape HTML
function escapeHtml(text) {
    return text.replace(/&/g, "&amp;")
               .replace(/</g, "&lt;")
               .replace(/>/g, "&gt;");
}

// --- Painel de setores ---
fetch("setores_list.asp")
    .then(r => r.text())
    .then(html => {
        document.getElementById("setores-container").innerHTML = html;
    });

// Envia mensagem ao clicar no setor
function selecionarSetor(nomeSetor) {
    const perguntaInput = document.getElementById("pergunta");
    perguntaInput.value = nomeSetor;
    enviarMensagem();
}
