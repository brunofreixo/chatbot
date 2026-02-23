<%@LANGUAGE="VBSCRIPT" CODEPAGE="65001"%>
<%
Response.ContentType = "text/html; charset=utf-8"

If IsEmpty(Session("chat_history")) Or Session("chat_history") = "" Then
    Session("chat_history") = "<div class='message bot'><span>Verônica:</span> Olá! Olá! Me diga o que está procurando.</div>"
End If

Response.Write Session("chat_history")
%>
