Set WshShell = CreateObject("WScript.Shell")
Set objFSO = CreateObject("Scripting.FileSystemObject")

currentDir = objFSO.GetParentFolderName(WScript.ScriptFullName)
appUrl = "http://localhost:4287/"
startCmd = "cmd /c cd /d """ & currentDir & """ && npm run dev"

WshShell.Run startCmd, 0, False

maxRetries = 600
waitTime = 1000
isReady = False

For i = 1 To maxRetries
    WScript.Sleep waitTime
    
    On Error Resume Next
    
    Set objHTTP = CreateObject("MSXML2.XMLHTTP")
    objHTTP.Open "GET", appUrl & "?t=" & Timer, False
    objHTTP.Send
    
    If Err.Number = 0 Then
        If objHTTP.Status = 200 Or objHTTP.Status = 304 Then
            isReady = True
            Set objHTTP = Nothing
            On Error GoTo 0
            Exit For
        End If
    End If
    
    Set objHTTP = Nothing
    On Error GoTo 0
Next

If isReady Then
    WshShell.Run "explorer """ & appUrl & """", 1, False
Else
    MsgBox "Server startup timeout: " & appUrl, 16, "Error"
End If

Set objFSO = Nothing
Set WshShell = Nothing