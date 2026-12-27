#!/usr/bin/env python3
# /// script
# requires-python = ">=3.10"
# dependencies = ["pymupdf==1.26.4"]
# ///
"""Árbol familiar: la IA de análisis en este ordenador (Mac o Windows).
Uso:  uv run arbol.py config            busca y enlaza la carpeta de Drive (una sola vez)
      uv run arbol.py analizar          hace el análisis completo con la IA (sin Chrome)
      uv run arbol.py chrome            sesión interactiva con Chrome para buscar documentos oficiales
      uv run arbol.py doc NOMBRE        transcribe y analiza solo ese documento
      uv run arbol.py url arbolfamiliar://analizar   lo que llama la web (acepta solo «analizar» y «doc/NOMBRE»)
"""
import os, sys, json, re, subprocess, shutil, hashlib, unicodedata, datetime, getpass, platform, glob, urllib.request, urllib.parse
from pathlib import Path
APP = Path(os.environ.get("ARBOL_APP") or Path.home() / ".arbol-familiar"); APP.mkdir(parents=True, exist_ok=True)
RAW = "https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/"
NFC = lambda x: unicodedata.normalize("NFC", x)
HOY = datetime.date.today().isoformat()
def lee(f, d):
    try: return json.load(open(f, encoding="utf-8"))
    except Exception: return d
TIPOS = (".pdf", ".jpg", ".jpeg", ".png", ".tif", ".tiff")
def dime(*a):
    try: print(*a, flush=True)
    except Exception: pass   # ventana cerrada: seguimos sin imprimir
import signal
for _s in ("SIGHUP", "SIGTERM"):   # si se cierra la ventana, se limpia igualmente (candado, descargas)
    if hasattr(signal, _s): signal.signal(getattr(signal, _s), lambda *a: sys.exit(1))

# ---------- carpeta de datos (Drive para escritorio) ----------
def candidatas():
    h = Path.home(); r = []
    r += [Path(p) for p in glob.glob(str(h / "Library/CloudStorage/GoogleDrive-*/*/Arbol familiar"))]   # Mac
    for l in "GHDEFIJKLMNOPQRSTUVWXYZC":                                                                  # Windows: Drive como unidad
        for u in ("My Drive", "Mi unidad"): r.append(Path(f"{l}:/{u}/Arbol familiar"))
    for u in ("My Drive", "Mi unidad"): r.append(h / "Google Drive" / u / "Arbol familiar")
    r += [h / "Documents" / "Arbol familiar", h / "Arbol familiar"]
    return r
def valida(p): return (Path(p) / "arbol.ged").is_file()
def carpeta():
    c = lee(APP / "config.json", {}).get("carpeta")
    if c and valida(c): return Path(c)
    cmd_config(); return carpeta()   # primera vez: se busca y enlaza sola
def actualiza():  # baja la versión nueva de sus propios ficheros y se relanza si cambió
    if os.environ.get("ARBOL_SIN_ACTUALIZAR"): return
    aqui = Path(__file__).resolve().parent; cambio = False
    for n in ("arbol.py", "comprobar.py", "recortar.py", "unir.py"):
        try:
            with urllib.request.urlopen(RAW + "app/" + n, timeout=20) as r: t = r.read()
            if len(t) > 1000 and t != (aqui / n).read_bytes(): (aqui / n).write_bytes(t); cambio = cambio or n == "arbol.py"
        except Exception: pass
    if cambio: os.environ["ARBOL_SIN_ACTUALIZAR"] = "1"; os.execv(sys.executable, [sys.executable, *sys.argv])
def cmd_config():
    for p in candidatas():
        if valida(p):
            dime("He encontrado la carpeta:", p); break
    else:
        p = None
        try:
            import tkinter, tkinter.filedialog as fd; tkinter.Tk().withdraw(); p = fd.askdirectory(title="Elige la carpeta «Arbol familiar» de Drive")
        except Exception: pass
        p = p or input("No la encuentro. Escribe o pega la ruta de la carpeta «Arbol familiar» de Drive: ").strip().strip('"')
        if not valida(p): sys.exit("Esa carpeta no tiene arbol.ged dentro. ¿Está sincronizada con «Disponible sin conexión»? Mira la guía.")
    json.dump({"carpeta": str(p)}, open(APP / "config.json", "w", encoding="utf-8"))
    dime("Enlazada. Ya puedes lanzar la IA de análisis desde la web o con:  uv run arbol.py analizar")

# ---------- Claude ----------
def claude():
    c = shutil.which("claude")
    for x in (Path.home() / ".local/bin/claude", Path.home() / ".claude/local/claude", Path(os.environ.get("APPDATA", "x")) / "npm/claude.cmd", Path("/opt/homebrew/bin/claude"), Path("/usr/local/bin/claude")):
        if not c and x.exists(): c = str(x)
    return c or sys.exit("No encuentro el comando «claude». Mira el paso 2 de la guía.")
def llama(prompt, d, extra_dirs=()):
    cmd = [claude(), "-p", prompt, "--permission-mode", "acceptEdits", "--allowedTools", "Read", "Write", "Edit", "Glob", "Grep", "WebSearch", "WebFetch"]
    m = os.environ.get("ARBOL_MODELO") or lee(APP / "config.json", {}).get("modelo")
    if m: cmd += ["--model", m]
    for e in extra_dirs: cmd += ["--add-dir", str(e)]
    return subprocess.run(cmd, cwd=d).returncode

# ---------- candado en Drive (la web lo lee) ----------
def candado(d, quien, cosa):
    f = d / "pasada-en-curso.json"; x = lee(f, None)
    if x:
        try: edad = (datetime.datetime.now() - datetime.datetime.fromisoformat(x["desde"])).total_seconds()
        except Exception: edad = 1e9
        if edad < 3 * 3600: sys.exit(f"Ya hay un análisis en curso ({x.get('quien')}, desde {x.get('desde')[11:16]}). Espera a que acabe.")
    json.dump({"quien": quien, "cosa": cosa, "desde": datetime.datetime.now().isoformat(timespec="seconds")}, open(f, "w", encoding="utf-8"))
    return f

# ---------- preparación (lote, páginas ampliadas, lectura 2) ----------
def lote(d, maximo):
    docs = [NFC(n) for n in os.listdir(d / "Documentos") if not n.endswith(".md") and not n.startswith(".")]
    hechos = {NFC(x) for x in lee(d / "procesados.json", [])}
    desc = lee(d / "descargas.json", [])
    acept = {NFC(f.strip().split("/")[-1]) for p in lee(d / "aceptadas.json", []) if p.get("campo") == "DOCUMENTO" for f in str(p.get("fuente", "")).split(";") if f.strip()}
    espera = {NFC(x.get("archivo", "")) for x in desc if x.get("estado") in ("pendiente", "rechazado")} - acept
    bajados = {NFC(x.get("archivo", "")) for x in desc}; dd = lee(d / "docdatos.json", {})
    def prio(n):
        fam = n not in bajados or any(((dd.get(n) or {}).get(k, "") or "").strip() for k in ("fecha", "lugar", "comentario"))
        try: m = os.path.getmtime(d / "Documentos" / n)
        except Exception: m = 0
        return (0 if fam else 1, m)
    return sorted((n for n in docs if n not in hechos and n not in espera), key=prio)[:maximo], hechos
def ampliar(d, lt, hechos, solo=False):
    import fitz
    sal = APP / "ampliadas"; sal.mkdir(exist_ok=True); vivos = set(); ix = []
    for n in sorted(os.listdir(d / "Documentos")):
        if n.endswith(".md") or n.startswith("."): continue
        nn = NFC(n); f = d / "Documentos" / n; seg = sal / hashlib.md5(nn.encode()).hexdigest()[:10]; vivos.add(seg.name); ix.append(f"{nn}\t{seg.name}")
        if f.suffix.lower() not in TIPOS: continue   # páginas web guardadas como texto, etc.: no hay imagen que ampliar
        if (nn not in hechos or solo) and nn not in lt: continue
        firma = f"{f.stat().st_size}-{int(f.stat().st_mtime)}-{nn}"
        try:
            if (seg / "LEEME.txt").read_text(encoding="utf-8").splitlines()[0] == firma: continue
        except Exception: pass
        shutil.rmtree(seg, ignore_errors=True); seg.mkdir()
        try:
            doc = fitz.open(f); pdf = f.suffix.lower() == ".pdf"
            for k in range(min(doc.page_count, 40)):
                p = doc[k]; r = p.rect; h = r.height; z1, z2 = (170 / 72, 300 / 72) if pdf else (1, 1)
                b = seg / f"p{k + 1:02d}"
                p.get_pixmap(matrix=fitz.Matrix(z1, z1)).save(str(b) + "-completa.png")
                p.get_pixmap(matrix=fitz.Matrix(z2, z2), clip=fitz.Rect(r.x0, r.y0, r.x1, r.y0 + h / 2 + h / 20)).save(str(b) + "-arriba.png")
                p.get_pixmap(matrix=fitz.Matrix(z2, z2), clip=fitz.Rect(r.x0, r.y0 + h / 2 - h / 20, r.x1, r.y1)).save(str(b) + "-abajo.png")
        except Exception as e:
            dime("No pude ampliar", nn, e); continue
        (seg / "LEEME.txt").write_text(firma + f"\nDocumento: {nn}\nCada pagina: pNN-completa.png (vista general), pNN-arriba.png y pNN-abajo.png (mitades a mas resolucion, con solape). Abrelas con Read.\n", encoding="utf-8")
    for s in sal.iterdir():
        if s.is_dir() and s.name not in vivos: shutil.rmtree(s, ignore_errors=True)
    (sal / "INDICE.txt").write_text("\n".join(ix), encoding="utf-8")
    return sal
def lectura2(d):
    out = []
    for n in sorted(os.listdir(d / "Documentos")):
        if n.endswith(".md") or n.startswith("."): continue
        try: t = (d / "Documentos" / (n + ".md")).read_text(encoding="utf-8")
        except Exception: continue
        i = t.find("Diferencias entre lecturas")
        if i < 0 or "pendiente" in t[i:i + 400].lower(): out.append(NFC(n))
    return out[:4]

def fresca(d, nombre):
    try:
        with urllib.request.urlopen(RAW + nombre, timeout=20) as r: t = r.read().decode("utf-8")
        if len(t) > 2000: (d / nombre).write_text(t, encoding="utf-8")
    except Exception as e: dime("No pude bajar las instrucciones nuevas; uso las que hay.", e)
def sub(script, d):
    f = Path(__file__).with_name(script)
    if f.exists(): subprocess.run([sys.executable, "-I", str(f)], cwd=d, env={**os.environ, "ARBOL_APP": str(APP)})

SIN_PREGUNTAR = "Nadie te va a contestar durante el análisis: no pidas confirmación ni preguntes si continúas; ejecuta cada caso completo, con sus búsquedas en línea, y apunta cada búsqueda en busquedas.json."
def cmd_pasada(solo=None):
    d = carpeta(); quien = f"{getpass.getuser()} en {platform.node()}"
    cand = candado(d, quien, "documento " + solo if solo else "análisis")
    try:
        fresca(d, "procesar.md")
        if not (d / "procesar.md").exists(): sys.exit("Falta procesar.md")
        sub("recortar.py", d)
        sub("comprobar.py", d)   # los avisos de ahora, para que la IA los vea al empezar (no los de la pasada anterior)
        if solo:
            lt = [NFC(solo)]; hechos = {NFC(x) for x in lee(d / "procesados.json", [])}
            if not (d / "Documentos" / solo).is_file(): sys.exit("No existe ese documento en la carpeta.")
        else: lt, hechos = lote(d, int(os.environ.get("LOTE_MAX") or 8))
        sal = ampliar(d, set(lt), hechos, bool(solo))
        dime("Lote:", len(lt), "documentos")
        extra = (f" LOTE de esta pasada para el caso A (máximo {len(lt)}): {'; '.join(lt)}. Los demás documentos nuevos quedan para otra pasada y NO los toques." if lt else " Caso A: esta pasada no hay documentos nuevos que transcribir.")
        extra += " " + os.environ.get("ARBOL_EXTRA", "")   # encargo puntual del administrador (solo si se lanza con esta variable)
        if solo: extra += " En esta llamada SOLO haces el caso A con ese documento (transcripción, personas, propuestas e historias de ese documento) y nada más."
        ok = llama(f"Sigue al pie de la letra las instrucciones del fichero procesar.md de esta carpeta.{extra} {SIN_PREGUNTAR} No hagas segundas lecturas en esta llamada y NO escribas la sección «Diferencias entre lecturas» (ni siquiera como pendiente): se hacen aparte. Termina con una frase de resumen.", d, [sal]) == 0
        if ok and not solo: shutil.copyfile(d / "arbol.ged", d / "arbol-visto.ged")
        l2 = lectura2(d) if not solo else []
        if l2: llama("Del fichero procesar.md de esta carpeta aplica SOLO la regla «Segunda lectura ciega» (y «Páginas ampliadas»): abre cada imagen otra vez, léela desde cero, compara con la transcripción y añade a cada .md la sección «## Diferencias entre lecturas». Documentos: " + "; ".join(l2) + ". No hagas nada más y nadie te va a contestar. Termina con una frase de resumen.", d, [sal])
        sub("comprobar.py", d)
        dime("Análisis terminado." if ok else "La IA terminó con error: mira el aviso de arriba.")
    finally:
        try: cand.unlink()
        except Exception: pass

FOCO = "FOCO DE ESTA SESIÓN: las dos ramas por igual (50/50). Reparte el presupuesto a partes iguales entre la rama paterna y la materna de la persona raíz y busca documentos oficiales (bautismos, matrimonios, defunciones, padrones, expedientes, prensa) que aporten NUEVAS GENERACIONES: los padres y abuelos de los antepasados fallecidos que aún no los tienen en el árbol, empezando por los más cercanos. No busques nada sobre personas vivas. Empieza por la rama que lleve más tiempo sin búsquedas. Las reglas de siempre siguen en vigor (solo fallecidos, solo documentos oficiales, nada de árboles ajenos como prueba)."
def recoge_descargas(d, antes, t0):  # lo que la IA descargó con Chrome pasa de Descargas a Documentos (solo PDF/imagen, ≤25 MB, nombres sencillos, nada idéntico a lo que ya hay)
    dl = Path.home() / "Downloads"; ok = []
    for f in sorted(dl.iterdir()) if dl.is_dir() else []:
        if f.name in antes or not f.is_file() or f.suffix.lower() not in TIPOS or f.stat().st_size > 25 * 2**20 or f.stat().st_mtime < t0: continue
        if not re.fullmatch(r"[A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ _.,()-]+", f.name) or (d / "Documentos" / f.name).exists(): continue
        h = hashlib.sha256(f.read_bytes()).hexdigest()
        if any(g.is_file() and g.stat().st_size == f.stat().st_size and hashlib.sha256(g.read_bytes()).hexdigest() == h for g in (d / "Documentos").iterdir()): continue
        ok.append(f)
    if len(ok) > 40: dime(f"Descargas: {len(ok)} archivos nuevos (demasiados), no se mueve nada"); return
    L = lee(d / "descargas.json", []); P = lee(d / "propuestas.json", [])
    for f in ok:
        shutil.move(str(f), str(d / "Documentos" / f.name))
        L = [x for x in L if x.get("archivo") != f.name]; L.append({"archivo": f.name, "fecha": HOY, "origen": "IA con Chrome", "estado": "pendiente"})
        if not any(str(p.get("fuente", "")).endswith("/" + f.name) for p in P):  # red de seguridad: si la IA no creó la propuesta, se crea una básica
            u = t = ""
            try:
                for l in (d / "Pistas.md").read_text(encoding="utf-8").splitlines():
                    m = re.search(r"Descargado: " + re.escape(f.name) + r"\s*←\s*(\S+?),\s*(.*)", l.strip())
                    if m: u, t = m[1], m[2]
            except Exception: pass
            P.append({"url": u, "persona": "", "campo": "DOCUMENTO", "valor": "", "fuente": "Documentos/" + f.name, "descargado": True, "titulo": f.name, "menciona": "", "motivo": ("Descargado con Chrome. Según las notas de la IA: " + t + " Aún no se ha leído.") if t else "La IA lo descargó de un archivo oficial con Chrome, pero no dejó explicación. Ábrelo para ver de qué trata."})
        dime("Descargado y movido a Documentos:", f.name)
    json.dump(L, open(d / "descargas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1); json.dump(P, open(d / "propuestas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
def cmd_chrome():
    d = carpeta(); n = sum(1 for x in lee(d / "fuentes.json", []) if x.get("estado") != "consultada" and str(x.get("url", "")).startswith("http"))
    if not n: sys.exit("No hay fuentes pendientes de revisar con Chrome.")
    dime(f"Hay {n} fuente(s) pendientes. La sesión revisará unas 6, por orden de prioridad. Es interactiva: la IA te preguntará lo que necesite y NO inicia sesión por ti. Necesitas Chrome con la extensión de Claude, y estar delante.")
    if input("¿Empezar? (s/n) ").strip().lower() not in ("s", "si", "sí"): sys.exit("No se ha hecho nada.")
    cand = candado(d, f"{getpass.getuser()} en {platform.node()}", "sesión con Chrome"); listo = False
    try:
        fresca(d, "navegar.md")
        if not (d / "navegar.md").exists(): sys.exit("Falta navegar.md")
        for x in ("chrome-bloqueos.json", "chrome-bloqueos.txt"):
            try: (d / x).unlink()
            except OSError: pass
        dl = Path.home() / "Downloads"; antes = {f.name for f in dl.iterdir()} if dl.is_dir() else set(); t0 = datetime.datetime.now().timestamp(); listo = True
        m = os.environ.get("ARBOL_MODELO") or lee(APP / "config.json", {}).get("modelo")
        subprocess.run([claude(), "Sigue al pie de la letra las instrucciones del fichero navegar.md de esta carpeta. Esta sesión es interactiva: el administrador está delante, pregúntale lo que haga falta decidir y espera su respuesta. Empieza diciéndole tu plan. Cuando termines, dile al administrador que, si está conforme, escriba /exit para cerrar la sesión (así se recogen las descargas). " + FOCO, "--chrome", *(["--model", m] if m else []), "--permission-mode", "acceptEdits", "--allowedTools"] + "Read,Write,Edit,Glob,Grep,mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__tabs_close_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__read_page,mcp__claude-in-chrome__find,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__form_input".split(","), cwd=d)
        dime("Sesión terminada.")
    finally:   # también si se cierra la ventana
        if listo:
            try: recoge_descargas(d, antes, t0); sub("unir.py", d); sub("recortar.py", d)
            except BaseException as e: dime("No pude recoger las descargas:", e)
        try: cand.unlink()
        except Exception: pass

def cmd_url(u):
    p = urllib.parse.urlparse(u); x = urllib.parse.unquote((p.netloc + p.path).strip("/"))
    if x in ("analizar", "pasada"): return cmd_pasada()
    if x == "chrome": return cmd_chrome()
    m = re.fullmatch(r"doc/([^/\\]{1,200})", x)
    if m and not m[1].startswith("."): return cmd_pasada(NFC(m[1]))
    sys.exit("Orden no permitida.")

if __name__ == "__main__":
    a = sys.argv[1:] or ["ayuda"]
    if a[0] != "ayuda": actualiza()
    {"config": cmd_config, "chrome": cmd_chrome, "analizar": cmd_pasada, "pasada": cmd_pasada}.get(a[0], lambda: cmd_url(a[1]) if a[0] == "url" and len(a) > 1 else cmd_pasada(a[1]) if a[0] == "doc" and len(a) > 1 else dime(__doc__))()
