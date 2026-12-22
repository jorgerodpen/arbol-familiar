#!/bin/bash
# Se ejecuta una vez al día. Comprueba SIN IA si hay algo que hacer; solo entonces lanza Claude.
# Carpeta familiar sincronizada (Drive para escritorio): se puede cambiar con ARBOL_DIR.
DIR="${ARBOL_DIR:-$HOME/Documents/Arbol familiar}"
RAW="https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/procesar.md"
CLAUDE="${CLAUDE_BIN:-$(command -v claude)}"
cd "$DIR" 2>/dev/null || { echo "No existe $DIR"; exit 0; }
[ -f arbol.ged ] || { echo "Todavía no hay árbol importado"; exit 0; }

# Uso: revisar.sh            -> solo trabaja si hay novedades
#      revisar.sh --forzar    -> ejecuta ahora aunque no haya novedades (bajo demanda)
# 0 = hay trabajo; 1 = nada que hacer (la comprobación también guarda personas-vistas.json si no hay documentos procesados)
[ "$1" = "--forzar" ] || python3 - <<'PY'
import json, os, re, sys
def lee(f, d):
    try: return json.load(open(f, encoding="utf-8"))
    except Exception: return d
docs = [n for n in os.listdir("Documentos") if not n.endswith(".md") and not n.startswith(".")] if os.path.isdir("Documentos") else []
hechos = set(lee("procesados.json", []))
ged = open("arbol.ged", encoding="utf-8", errors="replace").read()
ids = sorted(set(re.findall(r"^0 @([^@]+)@ INDI", ged, re.M)))
vistos = set(lee("personas-vistas.json", []))
nuevos_docs = [d for d in docs if d not in hechos]
# contexto que escribe la familia (fecha, lugar, comentario): si cambia en un documento ya procesado, hay que releerlo
def ctx(x): return tuple((x or {}).get(k, "").strip() for k in ("fecha", "lugar", "comentario"))
dd, cv = lee("docdatos.json", {}), lee("contexto-visto.json", {})
cambiados = [d for d in docs if d in hechos and ctx(dd.get(d)) != ctx(cv.get(d))]
nuevas_personas = [i for i in ids if i not in vistos]
if nuevos_docs or cambiados or (nuevas_personas and hechos):
    print(f"Trabajo: {len(nuevos_docs)} documentos nuevos, {len(cambiados)} con contexto nuevo, {len(nuevas_personas)} personas nuevas")
    sys.exit(0)
if nuevas_personas:  # no hay documentos ya procesados donde buscarlas: solo se anotan
    json.dump(ids, open("personas-vistas.json", "w"))
print("Sin novedades")
sys.exit(1)
PY
[ $? -eq 0 ] || exit 0

curl -fsS --max-time 20 "$RAW" -o procesar.md.tmp && mv procesar.md.tmp procesar.md || rm -f procesar.md.tmp
[ -f procesar.md ] || { echo "Falta procesar.md"; exit 1; }
exec "$CLAUDE" -p "Sigue al pie de la letra las instrucciones del fichero procesar.md de esta carpeta. Termina con una frase de resumen." \
  --permission-mode acceptEdits --allowedTools Read Write Edit Glob Grep WebSearch WebFetch
