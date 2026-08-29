$projectPath = Split-Path -Parent $MyInvocation.MyCommand.Definition

Set-Location -Path $projectPath
npm run dev