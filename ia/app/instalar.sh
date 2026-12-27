#!/bin/bash
# Mac: instala la IA de análisis del árbol familiar. Un solo comando:
#   curl -fsSL https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/instalar.sh | bash
set -e
BASE="${BASE:-https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app}"
DIR="${DIR:-$HOME/.arbol-familiar-ia}"; mkdir -p "$DIR"
export PATH="$HOME/.local/bin:$HOME/.cargo/bin:$PATH"
command -v claude >/dev/null || curl -fsSL https://claude.ai/install.sh | bash
export PATH="$HOME/.local/bin:$PATH"
claude auth status >/dev/null 2>&1 || { echo; echo "Inicia sesión con tu cuenta de Claude; cuando termines, escribe /exit."; claude; }
command -v uv >/dev/null || curl -LsSf https://astral.sh/uv/install.sh | sh
export PATH="$HOME/.local/bin:$HOME/.cargo/bin:$PATH"
for f in arbol.py comprobar.py recortar.py unir.py instalar-mac.sh; do curl -fsSL "$BASE/$f" -o "$DIR/$f"; done
bash "$DIR/instalar-mac.sh"
uv run "$DIR/arbol.py" config
echo "Listo. Ya puedes usar los botones de la web (Más → Lanzar la IA de análisis)."
