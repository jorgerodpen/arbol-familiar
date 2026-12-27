#!/bin/bash
# Mac: instala la IA de análisis del árbol familiar. Un solo comando:
#   curl -fsSL https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/instalar.sh | bash
set -e
BASE="${BASE:-https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app}"
DIR="${DIR:-$HOME/.arbol-familiar-ia}"; mkdir -p "$DIR"
command -v claude >/dev/null || { echo "Falta Claude Code: instálalo y abre «claude» una vez para iniciar sesión (paso 2 de la guía). Luego repite este comando."; exit 1; }
command -v uv >/dev/null || curl -LsSf https://astral.sh/uv/install.sh | sh
export PATH="$HOME/.local/bin:$HOME/.cargo/bin:$PATH"
for f in arbol.py comprobar.py recortar.py instalar-mac.sh; do curl -fsSL "$BASE/$f" -o "$DIR/$f"; done
bash "$DIR/instalar-mac.sh"
uv run "$DIR/arbol.py" config
echo "Listo. Ya puedes usar los botones de la web (Más → Lanzar la IA de análisis)."
