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
    novaMsg.innerHTML = "<span>Assistente Virtual HFB:</span> " + msg;
    chatDiv.appendChild(novaMsg);
    scrollParaFim();
}

function mostrarDigitando() {
    esconderDigitando();
    const chatDiv = document.getElementById("chat");
    const digitandoDiv = document.createElement("div");
    digitandoDiv.id = "typing";
    digitandoDiv.className = "message bot typing";
    digitandoDiv.innerHTML = "<span>Assistente Virtual</span> <i>está digitando</i>";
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
            chatDiv.innerHTML = "<div class='message bot'><span>Assistente Virtual HFB:</span> Olá! Me diga o que está procurando.</div>";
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

// ===== Util =====
function el(id){ return document.getElementById(id); }

function nowTime(){
  const d = new Date();
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function scrollChatToBottom(){
  const c = el("chat");
  c.scrollTop = c.scrollHeight;
}

function createMsgRow({role, html, timeText}){
  const row = document.createElement("div");
  row.className = `msg-row ${role} msg-anim`;

  const avatar = document.createElement("div");
  avatar.className = `msg-avatar ${role}`;
  avatar.innerHTML = role === "bot"
    ? `<i class="fas fa-hospital"></i>`
    : `<i class="fas fa-user"></i>`;

  const bubbleWrap = document.createElement("div");

  const bubble = document.createElement("div");
  bubble.className = "msg-bubble";

  if(role === "user"){
    bubble.innerHTML = `
      <div class="msg-label">Você:</div>
      ${html}
  ` ;

  } else {
    bubble.innerHTML = `
      <div class="msg-label">Assistente Virtual HFB:</div>
      ${html}
    `;
  }

  const meta = document.createElement("div");
  meta.className = "msg-meta";
  meta.textContent = timeText || nowTime();

  bubbleWrap.appendChild(bubble);
  bubbleWrap.appendChild(meta);

  // Bot à esquerda com avatar; User à direita com avatar
  if(role === "bot"){
    row.appendChild(avatar);
    row.appendChild(bubbleWrap);
  } else {
    row.appendChild(bubbleWrap);
    row.appendChild(avatar);
  }

  return row;
}

// ===== Typing =====
let typingRow = null;

function showTyping(){
  if(typingRow) return;
  typingRow = document.createElement("div");
  typingRow.className = "msg-row bot";

  const avatar = document.createElement("div");
  avatar.className = "msg-avatar bot";
  avatar.innerHTML = `<i class="fas fa-hospital"></i>`;

  const bubbleWrap = document.createElement("div");

  const bubble = document.createElement("div");
  bubble.className = "msg-bubble";
  bubble.innerHTML = `
    <div class="typing" aria-label="Assistente digitando">
      <span class="dot"></span><span class="dot"></span><span class="dot"></span>
      <span style="margin-left:8px;color:#6c757d;font-size:13px;">Assistente Virtual HFB está digitando...</span>
    </div>
  `;

  bubbleWrap.appendChild(bubble);
  typingRow.appendChild(avatar);
  typingRow.appendChild(bubbleWrap);

  el("chat").appendChild(typingRow);
  scrollChatToBottom();
}

function hideTyping(){
  if(!typingRow) return;
  typingRow.remove();
  typingRow = null;
}

// ===== Render inicial =====
function initChatUI(){
  const c = el("chat");
  if(!c.dataset.inited){
    c.dataset.inited = "1";
    // Mensagem inicial
    c.appendChild(createMsgRow({
      role: "bot",
      html: `<b>Assistente Virtual HFB</b><br>Olá! Me diga o que você está procurando.`
    }));
    scrollChatToBottom();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initChatUI();

  // Enter envia
  const inp = el("pergunta");
  inp.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
      e.preventDefault();
      enviarMensagem();
    }
  });
});

// ===== Enviar =====
async function enviarMensagem(){
  const inp = el("pergunta");
  const pergunta = (inp.value || "").trim();
  if(!pergunta) return;

  // render user
  el("chat").appendChild(createMsgRow({
    role: "user",
    html: pergunta.replaceAll("<","&lt;").replaceAll(">","&gt;")
  }));

  inp.value = "";
  inp.disabled = true;
  scrollChatToBottom();

  showTyping();

  try {
    // chama seu endpoint existente
    const body = new URLSearchParams();
    body.append("pergunta", pergunta);

    const resp = await fetch("chatbot_ajax.asp", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
      body
    });

    const html = await resp.text();

    hideTyping();

    // Seu chatbot_ajax.asp parece retornar HTML pronto.
    // Vamos inserir como mensagem do bot, mantendo links etc.
    el("chat").appendChild(createMsgRow({
      role: "bot",
      html: html
    }));

    scrollChatToBottom();

  } catch (err){
    hideTyping();
    el("chat").appendChild(createMsgRow({
      role: "bot",
      html: `Não consegui responder agora. Tente novamente.`
    }));
    scrollChatToBottom();
  } finally {
    inp.disabled = false;
    inp.focus();
  }
}

// ===== Limpar =====
async function limparConversa(){
  // se você já tem chatbot_clear.asp, chama ele.
  try{
    await fetch("chatbot_clear.asp", { method: "POST" });
  }catch(e){}

  const c = el("chat");
  c.innerHTML = "";
  c.dataset.inited = "";
  initChatUI();
}