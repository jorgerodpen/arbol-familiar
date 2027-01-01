# Windows (SIN PROBAR): instala la IA de análisis del árbol familiar. En PowerShell:
#   irm https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/instalar.ps1 | iex
$base = "https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app"
$dir = "$env:USERPROFILE\.arbol-familiar-ia"; New-Item -ItemType Directory -Force $dir | Out-Null
if ($env:ARBOL_IA -eq "codex") {   # con ChatGPT (Codex) en vez de Claude: antes hay que tener Codex instalado y con la sesión iniciada (npm i -g @openai/codex, y luego: codex)
  if (-not (Get-Command codex -ErrorAction SilentlyContinue)) { Write-Host "Falta Codex. Instálalo con:  npm i -g @openai/codex  (necesita Node.js), abre «codex», inicia sesión con ChatGPT y vuelve a lanzar este instalador."; return }
  [Environment]::SetEnvironmentVariable("ARBOL_IA", "codex", "User")
} else {
if (-not (Get-Command claude -ErrorAction SilentlyContinue)) { irm https://claude.ai/install.ps1 | iex; $env:Path += ";$env:USERPROFILE\.local\bin" }
Write-Host "Inicia sesión con tu cuenta de Claude; cuando termines, escribe /exit."; claude
}
if (-not (Get-Command uv -ErrorAction SilentlyContinue)) { irm https://astral.sh/uv/install.ps1 | iex; $env:Path += ";$env:USERPROFILE\.local\bin" }
foreach ($f in "arbol.py","comprobar.py","recortar.py","unir.py") { Invoke-WebRequest "$base/$f" -OutFile "$dir\$f" }
$uv = (Get-Command uv).Source
$k = "HKCU:\Software\Classes\arbolfamiliar"
New-Item -Force $k | Out-Null; Set-ItemProperty $k "(default)" "URL:Arbol familiar"; Set-ItemProperty $k "URL Protocol" ""
New-Item -Force "$k\shell\open\command" | Out-Null
Set-ItemProperty "$k\shell\open\command" "(default)" "cmd /k `"`"$uv`" run `"$dir\arbol.py`" url `"%1`"`""
& $uv run "$dir\arbol.py" config
Write-Host "Listo. Ya puedes usar los botones de la web (Más → Lanzar la IA de análisis)."
