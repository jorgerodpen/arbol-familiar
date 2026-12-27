# Los PDF largos (libros, padrones) no se guardan enteros en Documentos: solo las páginas que la IA marcó como importantes.
# La IA lo pide con `paginas` («70-73» o «5,9-10»), páginas 1-based del PDF original, en la propuesta DOCUMENTO.
# El original se guarda fuera de Drive (~/.arbol-familiar/originales-recortados); si aún está en Descargas, se copia de allí.
import json, os, re, shutil, unicodedata
import fitz
N = lambda x: unicodedata.normalize('NFC', x)
ORIG = os.path.join(os.environ.get("ARBOL_APP") or os.path.expanduser("~/.arbol-familiar"), "originales-recortados")
DESC = os.path.expanduser("~/Downloads")
MIN, MAXP = 13, 12   # solo se recorta si el PDF tiene 13 páginas o más; un recorte tiene como mucho 12

def lee(f, d):
    try: return json.load(open(f, encoding="utf-8"))
    except Exception: return d

def paginas(txt, n):
    s = set()
    for a in re.split(r"[,;]", str(txt)):
        m = re.fullmatch(r"\s*(\d+)\s*(?:[-–]\s*(\d+))?\s*", a)
        if not m: return None
        i, j = int(m[1]), int(m[2] or m[1])
        if not 1 <= i <= j <= n: return None
        s.update(range(i, j + 1))
    return sorted(s) if s and len(s) <= MAXP else None

P = lee("propuestas.json", []); cambios = 0
for p in P:
    f = str(p.get("fuente", ""))
    if p.get("campo") != "DOCUMENTO" or ";" in f or not f.lower().endswith(".pdf") or p.get("recortado") or not p.get("paginas"): continue
    name = N(os.path.basename(f)); dest = os.path.join("Documentos", name)
    if os.path.exists(dest): src = dest
    elif os.path.isfile(os.path.join(DESC, name)):
        try: open(os.path.join(DESC, name), "rb").close(); src = os.path.join(DESC, name)   # sin permiso sobre Descargas (lanzador automático): se queda para otra vez
        except Exception: continue
    else: continue
    try:
        d = fitz.open(src); n = len(d)
        if n < MIN: continue
        pg = paginas(p["paginas"], n)
        if not pg: print("Recorte: páginas no válidas para", name, p["paginas"]); continue
        out = fitz.open()
        for k in pg: out.insert_pdf(d, from_page=k - 1, to_page=k - 1)
        os.makedirs(ORIG, exist_ok=True); tmp = dest + ".tmp"
        out.save(tmp, garbage=3, deflate=True); out.close(); d.close()
        if os.path.getsize(tmp) > 26214400: os.remove(tmp); print("Recorte: sigue pesando más de 25 MB", name); continue
        if src == dest: shutil.move(dest, os.path.join(ORIG, name))
        os.replace(tmp, dest)
    except Exception as e:
        print("Recorte fallido", name, e); continue
    p["recortado"] = True; p["pagina_original"] = pg[0]; p["pagina"] = 1
    rango = ", ".join(str(k) for k in pg)
    p["motivo"] = str(p.get("motivo", "")) + f" Este archivo es solo un extracto de {len(pg)} páginas de las {n} del original (páginas {rango} del original): las páginas que se citan arriba son las del original, y en este archivo la 1 es la {pg[0]} del original."
    cambios += 1; print("Recortado", name, f"{len(pg)} de {n} páginas")
if cambios: json.dump(P, open("propuestas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
