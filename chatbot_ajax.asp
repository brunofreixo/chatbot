<%@LANGUAGE="VBSCRIPT" CODEPAGE="65001"%>
<%
Response.ContentType = "text/plain"
On Error Resume Next

Dim pergunta, resposta, conn, rs, sql, errMsg
pergunta = Trim(Request.Form("pergunta"))

If pergunta = "" Then
    Response.Write "Por favor, digite algo."
    Response.End
End If

If IsEmpty(Session("chat_history")) Or Session("chat_history") = "" Then
    Session("chat_history") = "<div class='message bot'><span>Chat HFB:</span> Olá! Me diga o que está procurando.</div>"
End If

' Conexão
Set conn = Server.CreateObject("ADODB.Connection")
conn.Open "Driver={MySQL ODBC 3.51 Driver};DATABASE=bot_veronica;SERVER=10.21.88.12;UID=bot_veronica;PASSWORD=BotVer@2025"

If Err.Number <> 0 Then
    Response.Write "Erro ao conectar ao banco."
    Response.End
End If

Dim perguntaSanitizada
perguntaSanitizada = Replace(pergunta, "'", "''")

sql = "SELECT nome_pop, descricao, arquivo_path " & _
      "FROM pops " & _
      "WHERE ativo = 1 AND (" & _
      "palavras_chave LIKE '%" & perguntaSanitizada & "%' " & _
      "OR setor LIKE '%" & perguntaSanitizada & "%' " & _
      "OR nome_pop LIKE '%" & perguntaSanitizada & "%')"

Set rs = conn.Execute(sql)

If Err.Number <> 0 Then
    Response.Write "Erro ao executar a consulta."
    Response.End
End If

If Not rs.EOF Then
    resposta = "Encontrei os seguintes documentos relacionados ao termo <b>“" & Server.HTMLEncode(pergunta) & "”</b>:<br><br>"
    Do While Not rs.EOF
        resposta = resposta & "<b><a href='" & Server.HTMLEncode(rs("arquivo_path")) & "' target='_blank'><i class='fas fa-file-pdf text-danger'></i> " & Server.HTMLEncode(rs("nome_pop")) & "</a></b><br>"
        resposta = resposta & "<small>" & Server.HTMLEncode(rs("descricao")) & "</small><br><br>"
        rs.MoveNext
    Loop
Else
    resposta = "Não encontrei documentos com o termo <b>“" & Server.HTMLEncode(pergunta) & "”</b>.<br>Tente usar outras palavras-chave ou o nome do setor."
End If

rs.Close
Set rs = Nothing
conn.Close
Set conn = Nothing

' Atualiza o histórico
Session("chat_history") = Session("chat_history") & "<div class='message bot'><span>Chat HFB:</span> " & resposta & "</div>"

Response.Write resposta
%>
