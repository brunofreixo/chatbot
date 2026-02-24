<%@LANGUAGE="VBSCRIPT" CODEPAGE="65001"%>
<%
Response.ContentType = "text/html; charset=UTF-8"

Dim conn, rs, sql

Set conn = Server.CreateObject("ADODB.Connection")
conn.Open "Driver={MySQL ODBC 8.4 Unicode Driver};DATABASE=bot_veronica_novo;SERVER=localhost;UID=root;PASSWORD=Ibituruna#94"

sql = "SELECT setor, COUNT(*) AS qtd_arquivos FROM pops WHERE ativo = 1 GROUP BY setor ORDER BY setor"

Set rs = conn.Execute(sql)

If Not rs.EOF Then
    Response.Write "<div class='setores-list'>"
    Do While Not rs.EOF
        Response.Write "<button class='setor-btn' onclick=""selecionarSetor('" & Server.HTMLEncode(rs("setor")) & "')"" >" & _
                        Server.HTMLEncode(rs("setor")) & " (" & rs("qtd_arquivos") & ")</button><br>"
        rs.MoveNext
    Loop
    Response.Write "</div>"
Else
    Response.Write "<p>Nenhum setor encontrado.</p>"
End If

rs.Close
Set rs = Nothing
conn.Close
Set conn = Nothing
%>
