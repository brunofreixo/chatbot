<%@LANGUAGE="VBSCRIPT" CODEPAGE="65001"%>
<%
Response.ContentType = "text/plain"

Dim pergunta
pergunta = Trim(Request.Form("pergunta"))

If pergunta <> "" Then
    If IsEmpty(Session("chat_history")) Or Session("chat_history") = "" Then
        Session("chat_history") = "<div class='message bot'><span>Verônica:</span> Olá! Me diga o que está procurando.</div>"
    End If

    Session("chat_history") = Session("chat_history") & "<div class='message user'><span>Você:</span> " & Server.HTMLEncode(pergunta) & "</div>"
End If

Response.Write "ok"
%>
