<%@LANGUAGE="VBSCRIPT" CODEPAGE="65001"%>
<%
Session.CodePage = 65001
Response.CharSet = "UTF-8"
%>
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Assistente Virtual HFB</title>
    <link rel="stylesheet" href="plugins/fontawesome-free/css/all.min.css">
    <link rel="stylesheet" href="dist/css/adminlte.min.css">
    <link rel="stylesheet" href="chatbot.css">
    <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>

<div class="main-container">

    <!-- Painel de setores -->
    <div class="panel-setores">
        <h4>Setores</h4>
        <div id="setores-container">
            <!-- setores_list.asp será carregado via JS -->
        </div>
    </div>

    <!-- Chat -->
    <div class="chat-container">
        <div class="chat-header d-flex align-items-center">
            <img src="dist/img/AdminLTELogo.png" style="height:40px; margin-right:12px;">
            <i class="fas fa-hospital"></i>
            <h5 class="mb-0">&nbsp;
                Assistente Virtual HFB
            </h5>
        </div>

        <div id="chat" class="chat-body"></div>
            <%
            If IsEmpty(Session("chat_history")) Or Session("chat_history") = "" Then
                Dim primeiraMsg
                primeiraMsg = "<div class='message bot'><span>Assistente Virtual HFB:</span> Olá! Me diga o que está procurando.</div>"
                Session("chat_history") = primeiraMsg
            End If
            Response.Write Session("chat_history")
            %>
        

        <div class="chat-footer">
            <input type="text" id="pergunta" class="form-control" placeholder="Digite sua mensagem..." autofocus />
            <div class="botoes-chat">
                <button class="btn btn-primary" onclick="enviarMensagem()">Enviar</button>
                <button class="btn btn-secondary" onclick="limparConversa()">Limpar</button>
            </div>
        </div>
        <footer class="footer-hfb text-center">
    <img src="dist/img/logo-hospital.png">
</footer>


    </div>
</div>

<script src="chatbot.js"></script>

</body>
</html>
