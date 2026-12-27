#!/bin/bash
# Mac: crea la mini-aplicación «Arbol familiar» que recibe los enlaces arbolfamiliar:// de la web y lanza arbol.py con uv.
# Uso: bash instalar-mac.sh            (déjalo en la misma carpeta que arbol.py)
set -e
AQUI="$(cd "$(dirname "$0")" && pwd)"
PY="$(command -v uv)" || { echo "Falta uv (paso 3 de la guía)."; exit 1; }
[ -f "$AQUI/arbol.py" ] || { echo "No encuentro arbol.py junto a este fichero."; exit 1; }
DEST="${DEST:-$HOME/Applications}"; APP="$DEST/Arbol familiar.app"
mkdir -p "$DEST"; rm -rf "$APP"
esc() { printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g'; }
AS="$(mktemp -t arbolfam).applescript"
cat > "$AS" <<AS2
on open location u
	set cmd to (quoted form of "$(esc "$PY")") & " run " & (quoted form of "$(esc "$AQUI/arbol.py")") & " url " & (quoted form of u)
	tell application "Terminal"
		activate
		do script cmd
	end tell
end open location
on run
	display dialog "Esta aplicación la abre la web del árbol familiar. No hace falta abrirla a mano." buttons {"OK"}
end run
AS2
osacompile -o "$APP" "$AS"; rm -f "$AS"
P="$APP/Contents/Info.plist"
/usr/libexec/PlistBuddy -c "Add :CFBundleIdentifier string es.arbolfamiliar.lanzador" "$P" 2>/dev/null || /usr/libexec/PlistBuddy -c "Set :CFBundleIdentifier es.arbolfamiliar.lanzador" "$P"
/usr/libexec/PlistBuddy -c "Add :CFBundleURLTypes array" "$P"
/usr/libexec/PlistBuddy -c "Add :CFBundleURLTypes:0 dict" "$P"
/usr/libexec/PlistBuddy -c "Add :CFBundleURLTypes:0:CFBundleURLName string Arbol familiar" "$P"
/usr/libexec/PlistBuddy -c "Add :CFBundleURLTypes:0:CFBundleURLSchemes array" "$P"
/usr/libexec/PlistBuddy -c "Add :CFBundleURLTypes:0:CFBundleURLSchemes:0 string arbolfamiliar" "$P"
codesign --force --sign - "$APP" >/dev/null 2>&1 || true
[ -n "$NO_REGISTRAR" ] || /System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$APP"
echo "Hecho: $APP"
echo "Ahora, si no lo has hecho, enlaza la carpeta:  $PY run \"$AQUI/arbol.py\" config"
