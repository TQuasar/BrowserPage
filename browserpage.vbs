Set WshShell = CreateObject("WScript.Shell")
Set objFSO = CreateObject("Scripting.FileSystemObject")

currentDir = objFSO.GetParentFolderName(WScript.ScriptFullName)
appUrl = "http://localhost:4287/"
startCmd = "cmd /c cd /d """ & currentDir & """ && npm run dev"

WshShell.Run startCmd, 0, False

On Error Resume Next
For i = 1 To 200
    WScript.Sleep 100
    Set objHTTP = CreateObject("MSXML2.XMLHTTP")
    objHTTP.Open "GET", appUrl, False
    objHTTP.Send 
    If Err.Number = 0 Then
        If objHTTP.Status = 200 Or objHTTP.Status = 304 Then
            Exit For
        End If
    End If
    Set objHTTP = Nothing
Next
On Error GoTo 0 

WshShell.Run "explorer """ & appUrl & """", 1, False

Set objFSO = Nothing
Set WshShell = Nothing