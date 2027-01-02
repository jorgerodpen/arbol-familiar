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
      uv run arbol.py url arbolfamiliar://analizar   lo que llama la web (acepta «analizar», «chrome», «doc/NOMBRE» y «docs/…»)
"""
import struct, os, sys, json, re, time, threading, subprocess, shutil, hashlib, unicodedata, datetime, getpass, platform, glob, urllib.request, urllib.parse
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
    aqui = Path(__file__).resolve().parent; cambio = False; nuevos = []
    for n in ("arbol.py", "comprobar.py", "recortar.py", "unir.py"):
        try:
            with urllib.request.urlopen(RAW + "app/" + n, timeout=20) as r: t = r.read()
            if len(t) > 1000 and t != (aqui / n).read_bytes(): (aqui / n).write_bytes(t); nuevos.append(n); cambio = cambio or n == "arbol.py"
        except Exception: pass
    if nuevos: dime("Actualizado a la versión nueva:", ", ".join(nuevos))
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
def limpio():   # sin la configuración personal de cada ordenador (plugins, hooks): la IA trabaja igual en todos
    try:
        ok = "--setting-sources" in subprocess.run([claude(), "--help"], capture_output=True, text=True, timeout=30).stdout
    except Exception: ok = False
    return ["--setting-sources", "project,local"] if ok else []
def con_codex():   # IA alternativa: ChatGPT (Codex). Se activa con ARBOL_IA=codex o "ia": "codex" en config.json. Solo para el análisis y la transcripción, no para Chrome
    return (os.environ.get("ARBOL_IA") or lee(APP / "config.json", {}).get("ia") or "claude").lower() == "codex"
def codex():
    c = shutil.which("codex")
    for x in (Path("/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex"), Path(os.environ.get("LOCALAPPDATA", "x")) / "Programs/codex/codex.exe"):
        if not c and x.exists(): c = str(x)
    return c or sys.exit("No encuentro Codex. Instala la app de ChatGPT (trae Codex) o «npm i -g @openai/codex» e inicia sesión con ChatGPT.")
def llama(prompt, d, extra_dirs=()):
    if con_codex():
        cmd = [codex(), "exec", "--skip-git-repo-check", "--ignore-user-config", "-s", "workspace-write", "-C", str(d)]
        m = os.environ.get("ARBOL_MODELO_CODEX") or lee(APP / "config.json", {}).get("modelo_codex")
        if m: cmd += ["-m", m]
        for e in extra_dirs: cmd += ["--add-dir", str(e)]
        return subprocess.run(cmd + ["-"], input=prompt, text=True, encoding="utf-8").returncode   # el texto va por la entrada estándar: en Windows evita los problemas de comillas y el límite de largo de la línea de órdenes
    cmd = [claude(), "-p", prompt, "--permission-mode", "acceptEdits", "--allowedTools", "Read", "Write", "Edit", "Glob", "Grep", "WebSearch", "WebFetch"] + limpio()
    m = os.environ.get("ARBOL_MODELO") or lee(APP / "config.json", {}).get("modelo")
    if m: cmd += ["--model", m]
    for e in extra_dirs: cmd += ["--add-dir", str(e)]
    return subprocess.run(cmd, cwd=d).returncode

# ---------- candado en Drive (la web lo lee) ----------
def proceso_vivo(pid):
    """¿existe ese proceso? En Windows os.kill(pid, 0) no sirve (da error o, peor, termina el proceso), así que se pregunta a Windows."""
    try:
        if os.name == "nt":
            import ctypes
            k = ctypes.windll.kernel32; h = k.OpenProcess(0x1000, 0, pid)   # PROCESS_QUERY_LIMITED_INFORMATION
            if not h: return False
            c = ctypes.c_ulong(); ok = k.GetExitCodeProcess(h, ctypes.byref(c)); k.CloseHandle(h)
            return not ok or c.value == 259   # 259 = sigue en marcha
        os.kill(pid, 0); return True
    except ProcessLookupError: return False
    except Exception: return True
def candado(d, quien, cosa):
    f = d / "pasada-en-curso.json"; x = lee(f, None)
    if x:
        try: edad = (datetime.datetime.now() - datetime.datetime.fromisoformat(x.get("latido") or x["desde"])).total_seconds()
        except Exception: edad = 1e9
        tope = 600 if x.get("latido") else 3 * 3600   # con latido (se renueva cada minuto) basta con 10 min sin señal; sin él, candados de versiones antiguas: 3 h desde el inicio
        vivo = True
        if x.get("quien") == quien and x.get("pid"):   # el candado es de este mismo ordenador: si su proceso ya no existe (ventana cerrada, fallo), está huérfano
            vivo = proceso_vivo(int(x["pid"]))
        if vivo and edad < tope: sys.exit(f"Ya hay en curso: {x.get('cosa') or 'un análisis'} ({x.get('quien')}, desde las {x.get('desde')[11:16]}). Espera a que acabe.")
    ahora = lambda: datetime.datetime.now().isoformat(timespec="seconds")
    datos = {"quien": quien, "cosa": cosa, "pid": os.getpid(), "desde": ahora(), "latido": ahora()}
    json.dump(datos, open(f, "w", encoding="utf-8"))
    time.sleep(3); y = lee(f, None)   # si otro ordenador empezó casi a la vez (Drive tarda en sincronizar), gana el último que escribió
    if y and y.get("pid") != datos["pid"]: sys.exit(f"Ya hay en curso: {y.get('cosa') or 'un análisis'} ({y.get('quien')}). Empezasteis a la vez; espera a que acabe.")
    def latido():   # mientras esta sesión siga viva, renueva la señal cada minuto; si el candado se borra al terminar, no lo recrea
        while True:
            time.sleep(60)
            z = lee(f, None)
            if not z or z.get("pid") != datos["pid"]: return
            z["latido"] = ahora()
            try: json.dump(z, open(f, "w", encoding="utf-8"))
            except OSError: pass
    threading.Thread(target=latido, daemon=True).start()
    return f

# ---------- preparación (lote, páginas ampliadas, lectura 2) ----------
def md(d, n):
    try: return (d / "Documentos" / (n + ".md")).read_text(encoding="utf-8")
    except Exception: return ""
def segunda_hecha(d, n):   # la señal es una marca en segundas.json que pone el lanzador al acabar la segunda lectura; el texto del .md solo vale para lo anterior a la marca
    return n in lee(d / "segundas.json", []) or lectura_hecha(md(d, n))
def marca_segunda(d, n):
    L = lee(d / "segundas.json", [])
    if n not in L and "Diferencias entre lecturas" in md(d, n): (d / "segundas.json").write_text(json.dumps(sorted(L + [n]), ensure_ascii=False, indent=1), encoding="utf-8")
def lectura_hecha(t):
    i = t.find("Diferencias entre lecturas")
    return i >= 0 and not re.match(r"\W*(segunda lectura\W*)?pendientes?\b", t[i + 27:i + 80].lower())   # solo cuenta como pendiente si la sección EMPIEZA así; una duda que mencione «pendientes» (defunciones pendientes) no la anula
def lotes(d, maximo):
    """(por transcribir, por analizar): lo que aún no tiene .md (o lo dejó una IA externa sin comprobar) y lo transcrito con sus dos lecturas que aún no se ha analizado."""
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
    def falta(n):
        t = md(d, n); return not t or ("IA externa" in t[-800:] and "comprobada" not in t[-800:])
    ok = sorted((n for n in docs if n not in espera), key=prio)
    return [n for n in ok if n not in hechos and falta(n)][:maximo], [n for n in ok if n not in hechos and not falta(n) and segunda_hecha(d, n)][:maximo], hechos | {n for n in docs if md(d, n)}
def digital(p):   # página con texto real: texto suficiente y sin una imagen que ocupe casi toda la página (un escaneo con OCR invisible sí es imagen)
    if len(p.get_text().strip()) < 150: return False
    a = p.rect.width * p.rect.height
    try: return not any(r.width * r.height > .6 * a for i in p.get_images(full=True) for r in p.get_image_rects(i[0]))
    except Exception: return False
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
            txt = []; vistas = set(); fotos = 0
            for k in range(min(doc.page_count, 120 if pdf else 50)):
                p = doc[k]; r = p.rect; h = r.height; z1, z2 = (170 / 72, 300 / 72) if pdf else (1, 1)
                b = seg / f"p{k + 1:02d}"
                if pdf and digital(p):   # PDF de texto: se lee el texto, y de imagen solo las fotos que contenga
                    txt.append(f"=== Página {k + 1} ===\n" + p.get_text().strip())
                    for j, im in enumerate(p.get_images(full=True)):
                        if im[0] in vistas or len(vistas) >= 15: continue
                        try:
                            px = fitz.Pixmap(doc, im[0])
                            if min(px.width, px.height) < 250: continue
                            if px.n - px.alpha > 3: px = fitz.Pixmap(fitz.csRGB, px)
                            px.save(str(b) + f"-foto{j + 1}.png"); vistas.add(im[0]); fotos += 1
                        except Exception: pass
                    continue
                if k >= 50: continue
                p.get_pixmap(matrix=fitz.Matrix(z1, z1)).save(str(b) + "-completa.png")
                p.get_pixmap(matrix=fitz.Matrix(z2, z2), clip=fitz.Rect(r.x0, r.y0, r.x1, r.y0 + h / 2 + h / 20)).save(str(b) + "-arriba.png")
                p.get_pixmap(matrix=fitz.Matrix(z2, z2), clip=fitz.Rect(r.x0, r.y0 + h / 2 - h / 20, r.x1, r.y1)).save(str(b) + "-abajo.png")
        except Exception as e:
            dime("No pude ampliar", nn, e); continue
        if txt: (seg / "texto.txt").write_text("\n\n".join(txt), encoding="utf-8")
        (seg / "LEEME.txt").write_text(firma + f"\nDocumento: {nn}\n" + (f"Texto digital (no es imagen) de {len(txt)} pagina(s): texto.txt, con cabeceras «=== Página N ===». Esas paginas se leen como texto, no como imagen" + (f"; las {fotos} foto(s) o figura(s) que contienen estan como pNN-fotoK.png (abrelas con Read)" if fotos else "") + ".\n" if txt else "") + (f"Cada pagina: pNN-completa.png (vista general), pNN-arriba.png y pNN-abajo.png (mitades a mas resolucion, con solape). Abrelas con Read.\n" if any(seg.glob("p*-completa.png")) else ""), encoding="utf-8")
    for s in sal.iterdir():
        if s.is_dir() and s.name not in vivos: shutil.rmtree(s, ignore_errors=True)
    (sal / "INDICE.txt").write_text("\n".join(ix), encoding="utf-8")
    return sal
def fresca(d, nombre):
    try:
        with urllib.request.urlopen(RAW + nombre, timeout=20) as r: t = r.read().decode("utf-8")
        if len(t) > 2000: (d / nombre).write_text(t, encoding="utf-8")
    except Exception as e: dime("No pude bajar las instrucciones nuevas; uso las que hay.", e)
def sub(script, d):
    f = Path(__file__).with_name(script)
    if f.exists(): subprocess.run([sys.executable, "-I", str(f)], cwd=d, env={**os.environ, "ARBOL_APP": str(APP)})

SIN_PREGUNTAR = "Nadie te va a contestar durante el análisis: no pidas confirmación ni preguntes si continúas; ejecuta cada tarea completa, con sus búsquedas en línea, y apunta cada búsqueda en busquedas.json."
def lectura2(d):   # transcripciones que aún no tienen su segunda lectura ciega hecha
    return [NFC(n) for n in sorted(os.listdir(d / "Documentos")) if not n.endswith(".md") and not n.startswith(".") and md(d, NFC(n)) and not segunda_hecha(d, NFC(n))]
def base_t(sal): return "Sigue al pie de la letra las instrucciones del fichero transcribir.md de esta carpeta. " + f"Las páginas ampliadas están en {sal} (INDICE.txt dice qué carpeta es la de cada documento). " + "Nadie te va a contestar: no preguntes nada. Termina con una frase de resumen. "
def segunda(d, n, sal): r = llama(base_t(sal) + f"SEGUNDA LECTURA CIEGA del documento: {n}. Lee primero la imagen desde cero; el `.md` ya existe pero no lo abras hasta haber leído.", d, [sal]); marca_segunda(d, n); return r
def releer(d, n):   # transcripciones ya procesadas que más tiempo llevan sin releerse (las nunca releídas, primero), para la tarea 15
    if n <= 0: return []
    hechas = lee(d / "releidos.json", {}); proc = lee(d / "procesados.json", [])
    cand = [NFC(x) for x in proc if isinstance(x, str) and (d / "Documentos" / x).is_file() and segunda_hecha(d, NFC(x))]
    return sorted(cand, key=lambda x: (hechas.get(x) or "", x))[:n]
def de_la_familia(d):   # lo que la familia ha escrito y aún no se ha leído: la IA lo trataba como opcional al ir detrás de la tarea 15, así que se le impone
    L = []
    h = [x.get("id") for x in lee(d / "indicios.json", []) if isinstance(x, dict) and x.get("estado", "abierto") == "abierto" and any(isinstance(c, dict) and not c.get("revisado") for c in x.get("comentarios") or [])]
    if h: L.append("tarea 5 (comentarios de la familia sin revisar en los indicios " + ", ".join(h) + ")")
    j = [x.get("id") for x in lee(d / "indicios.json", []) if isinstance(x, dict) and x.get("origen") == "familia" and not x.get("buscada")]
    if j: L.append("tarea 6 (pistas de la familia sin buscar: " + ", ".join(j) + ")")
    e = [x for x in lee(d / "rechazadas.json", []) if isinstance(x, dict) and x.get("explicacion") and not x.get("revisada")]
    if e: L.append(f"tarea 8 ({len(e)} rechazo(s) con explicación sin revisar)")
    k = [x for x in (lee(d / "revisado.json", {}) or {}).get("notas", []) if isinstance(x, dict) and not x.get("revisada")]
    if k: L.append(f"tarea 7 ({len(k)} nota(s) sobre duplicados sin revisar)")
    i = [x for x in lee(d / "fuentes.json", []) if isinstance(x, dict) and x.get("estado") == "consultada" and isinstance(x.get("nota"), dict) and not x["nota"].get("revisada")]
    if i: L.append(f"tarea 9 ({len(i)} fuente(s) consultada(s) por la familia con nota sin revisar)")
    dd, cv = lee(d / "docdatos.json", {}), lee(d / "contexto-visto.json", {})
    c = [n for n in lee(d / "procesados.json", []) if (lambda a, b: any(str(a.get(f) or "") != str(b.get(f) or "") for f in ("fecha", "lugar", "comentario")))(dd.get(n) or {}, cv.get(n) or {})]
    if c: L.append(f"tarea 4 (el contexto ha cambiado en {len(c)} documento(s))")
    ids = {m[1] for m in re.finditer(r"^0 @([^@]+)@ INDI\n((?:[1-9].*\n?)*)", (d / "arbol.ged").read_text(encoding="utf-8"), re.M) if "\n1 _SINCONF PERSONA" not in "\n" + m[2]} if (d / "arbol.ged").exists() else set()   # las sin confirmar no son del árbol todavía
    nuevas = ids - set(lee(d / "personas-vistas.json", []))
    if nuevas: L.append(f"tarea 3 ({len(nuevas)} persona(s) nueva(s) en el árbol sin cruzar con los documentos ya procesados)")
    if (d / "arbol-visto.ged").exists() and (d / "arbol.ged").read_text(encoding="utf-8") != (d / "arbol-visto.ged").read_text(encoding="utf-8"): L.append("tarea 13 (el árbol ha cambiado desde la pasada anterior)")
    f = [n for n in lee(d / "procesados.json", []) if n not in set(lee(d / "fechas-revisadas.json", []))]
    if f: L.append(f"tarea 12 ({len(f)} documento(s) procesado(s) sin repaso de fechas aproximadas)")
    return L
def cmd_pasada():   # análisis: solo lee las transcripciones ya hechas y el árbol (transcribir es aparte: cmd_doc)
    d = carpeta(); cand = candado(d, f"{getpass.getuser()} en {platform.node()}", "análisis")
    try:
        fresca(d, "procesar.md")
        if not (d / "procesar.md").exists(): sys.exit("Falta procesar.md")
        sub("recortar.py", d)
        archiva_pistas(d)
        sub("comprobar.py", d)   # los avisos de ahora, para que la IA los vea al empezar (no los de la pasada anterior)
        l2 = lectura2(d)   # el análisis ya no hace segundas lecturas: se hacen al transcribir. Solo avisa de las que falten (esas no se analizan hasta tenerlas)
        if l2: dime("Aviso:", len(l2), "transcripciones sin segunda lectura (no se analizan hasta completarla al transcribir):", "; ".join(l2[:5]))
        ana = lotes(d, int(os.environ.get("LOTE_MAX") or 8))[1]
        dime("Por analizar:", len(ana), "documentos transcritos")
        extra = (f" LOTE de esta pasada para la tarea 2 (máximo {len(ana)}): {'; '.join(ana)}. Los demás documentos transcritos quedan para otra pasada y NO los toques." if ana else " Tarea 2: esta pasada no hay documentos transcritos nuevos que analizar.")
        mx = int(os.environ.get("LOTE_MAX") or 8); viejos = releer(d, mx - len(ana))
        if viejos: extra += f" TAREA 15 OBLIGATORIA en esta pasada (no es opcional ni se puede dar por no aplicable): relee estas {len(viejos)} transcripciones ya procesadas, que son las que más tiempo llevan sin releerse: {'; '.join(viejos)}. Aplica la tarea 15 a cada una y apúntalas todas en `releidos.json` con la fecha de hoy, aunque no saques nada."
        fam = de_la_familia(d)
        if fam: extra += " TAREAS OBLIGATORIAS CON TRABAJO PENDIENTE (lo que la familia ha escrito y espera respuesta, y lo que ha cambiado en el árbol o en los documentos; atiéndelos ANTES que la tarea 15 y no los des por no aplicables): " + "; ".join(fam) + "."
        extra += " TAREA 11 OBLIGATORIA en cada pasada (mantenimiento de indicios y fuentes: no es opcional ni se puede dar por no aplicable; si no hay nada que cambiar, dilo en el resumen). La tarea 15 es ADEMÁS de los demás casos, no en su lugar: haz también todos los que apliquen (C, E, H, I, J, K, L, B, F, N…)."
        extra += " " + os.environ.get("ARBOL_EXTRA", "")   # encargo puntual del administrador (solo si se lanza con esta variable)
        ok = llama(f"Sigue al pie de la letra las instrucciones del fichero procesar.md de esta carpeta.{extra} {SIN_PREGUNTAR} Las transcripciones ya están hechas: no abras imágenes ni PDF. Termina con una frase de resumen.", d) == 0
        if ok: shutil.copyfile(d / "arbol.ged", d / "arbol-visto.ged")
        sub("comprobar.py", d)
        dime("Análisis terminado." if ok else "La IA terminó con error: mira el aviso de arriba.")
    finally:
        try: cand.unlink()
        except Exception: pass
def transcribe(d, n):   # UN documento: primera lectura y, en otra llamada aparte, segunda lectura ciega
    sal = ampliar(d, {n}, {n}, True)
    dime("Transcribiendo:", n)
    if llama(base_t(sal) + f"PRIMERA LECTURA del documento: {n}", d, [sal]) == 0 and md(d, n):
        dime("Segunda lectura:", n); segunda(d, n, sal); return True
    return False
def cmd_doc(n):
    d = carpeta(); n = NFC(n)
    if not (d / "Documentos" / n).is_file(): sys.exit("No existe ese documento en la carpeta.")
    cand = candado(d, f"{getpass.getuser()} en {platform.node()}", "documento " + n)
    try:
        fresca(d, "transcribir.md")
        if not (d / "transcribir.md").exists(): sys.exit("Falta transcribir.md")
        dime("Transcrito. Ya se puede analizar con «Lanzar la IA de análisis»." if transcribe(d, n) else "No pude transcribirlo: vuelve a intentarlo.")
    finally:
        try: cand.unlink()
        except Exception: pass
def clave(n):   # identificador corto del nombre (FNV-1a de 32 bits sobre UTF-16): igual que en la web, para no mandar nombres largos en la dirección
    h = 2166136261
    for u in struct.unpack("<%dH" % (len(n.encode("utf-16-le")) // 2), n.encode("utf-16-le")): h = ((h ^ u) * 16777619) & 0xffffffff
    return "%08x" % h
def cmd_docs(arg):   # transcribe varios: «todos» los que no tienen transcripción, o los elegidos en la web (por clave)
    d = carpeta()
    pend = sorted(NFC(f.name) for f in (d / "Documentos").iterdir() if f.is_file() and f.suffix.lower() in TIPOS and not f.name.startswith(".") and not md(d, NFC(f.name)))
    L = pend if arg == "todos" else [n for n in pend if clave(n) in set(arg.split(","))]
    if not L: sys.exit("No hay documentos pendientes de transcribir entre los pedidos.")
    dime(f"Se transcribirán {len(L)} documento(s), cada uno con dos lecturas (gasta bastante de tu plan de Claude):"); [dime("  -", n) for n in L[:15]]
    if len(L) > 15: dime(f"  … y {len(L) - 15} más")
    if input("¿Empezar? (s/n) ").strip().lower() not in ("s", "si", "sí"): sys.exit("No se ha hecho nada.")
    cand = candado(d, f"{getpass.getuser()} en {platform.node()}", f"{len(L)} documentos")
    try:
        fresca(d, "transcribir.md")
        if not (d / "transcribir.md").exists(): sys.exit("Falta transcribir.md")
        fallos = []
        for k, n in enumerate(L, 1):
            dime(f"\nDocumento {k} de {len(L)}")
            try:
                if not transcribe(d, n): fallos.append(n)
            except Exception as e: dime("Fallo en", n, e); fallos.append(n)
        dime(f"Terminado: {len(L) - len(fallos)} transcrito(s)." + (f" No se pudieron: {', '.join(fallos)}. Vuelve a lanzarlo para reintentar." if fallos else " Ya se puede analizar con «Lanzar la IA de análisis»."))
    finally:
        try: cand.unlink()
        except Exception: pass

def objetivos(d, n=2):
    """Elige solos los objetivos de la sesión: extremos de línea directa (antepasados sin padre o sin madre en el árbol).
    Puntos: cercanía ×2 (generación más lejana del árbol menos la suya) + 1 si consta el lugar de nacimiento + 1 si consta el año + cada indicio abierto según su prioridad (1 vale 1 punto, 2 vale 0,6, 3 vale 0,3) - 0,2 × cada documento pendiente en fuentes.json que incluiría información suya, ponderado por su prioridad (1, 0,6, 0,3) - 0,05 por cada búsqueda ya hecha sin resultado que la nombra (tope 2). La rotación evita repetir."""
    try: g = (d / "arbol.ged").read_text(encoding="utf-8", errors="replace")
    except OSError: return ""
    I, F = {}, {}
    for m in re.finditer(r"^0 @([^@]+)@ (INDI|FAM)\n((?:[1-9].*\n?)*)", g, re.M): (I if m[2] == "INDI" else F)[m[1]] = m[3]
    def val(b, pat):
        m = re.search(pat, b, re.M); return m[1].strip() if m else ""
    def nom(i): return val(I[i], r"^1 NAME (.*)").replace("/", "")
    def padres(i):
        fc = val(I[i], r"^1 FAMC @([^@]+)@"); b = F.get(fc, "")
        return [val(b, r"^1 HUSB @([^@]+)@"), val(b, r"^1 WIFE @([^@]+)@")]
    tent = {i for i, b in I.items() if re.search(r"^1 _SINCONF PERSONA", b, re.M)}   # añadidas desde un indicio y aún sin confirmar: ni son objetivo ni cuentan como padres hasta que se verifiquen
    nombres = {i: nom(i) for i in tent}
    raiz = "I1" if "I1" in I else (next(iter(I)) if I else "")
    if not raiz: return ""
    I = {i: b for i, b in I.items() if i not in tent}
    rama = {}; gen = {}; pila = [(p, k, 1) for k, p in enumerate(padres(raiz)) if p in I]
    while pila:
        i, k, g = pila.pop(0)
        if i in rama: continue
        rama[i] = k; gen[i] = g; pila += [(p, k, g + 1) for p in padres(i) if p in I]
    maxgen = max(gen.values()) if gen else 0
    fuen = [x for x in lee(d / "fuentes.json", []) if x.get("estado") != "consultada"]   # documentos que se podrían pedir y traerían datos suyos
    ind = [x for x in lee(d / "indicios.json", []) if x.get("estado", "abierto") == "abierto"]
    quitar = lambda t: "".join(c for c in unicodedata.normalize("NFD", t.lower()) if unicodedata.category(c) != "Mn")
    nada = [_pl(f"{x.get('termino', '')} {x.get('detalle', '')}") for x in lee(d / "busquedas.json", []) if isinstance(x, dict) and x.get("resultado") == "nada"]
    pts = []
    for i, k in rama.items():
        p = padres(i)
        if all(p[j] in I for j in (0, 1)): continue
        mi = [x for x in ind if i in (x.get("personas") or [])]
        y = re.search(r"1 BIRT\n(?:2 .*\n)*?2 DATE .*?(\d{4})", I[i]); y = int(y[1]) if y else 0
        sc = 2 * (maxgen - gen[i])                                                       # cercanía: generación más lejana del árbol menos la suya
        sc += 1 if re.search(r"1 BIRT\n(?:2 .*\n)*?2 PLAC", I[i]) else 0           # consta el lugar de nacimiento
        sc += 1 if y else 0                                                          # consta al menos el año de nacimiento
        sc += sum({1: 1.0, 2: 0.6, 3: 0.3}.get(x.get("prioridad"), 0.5) for x in mi)
        sc -= 0.2 * sum({1: 1.0, 2: 0.6, 3: 0.3}.get(x.get("prioridad"), 0.5) for x in fuen if i in (x.get("personas") or []))   # resta poco por cada documento pendiente en fuentes que incluiría información suya (no impide buscar en otro sitio), ponderado por su prioridad
        g_, _, ap_ = val(I[i], r"^1 NAME (.*)").partition("/"); cl_ = [w for w in _pl(ap_.split("/")[0]).split() if len(w) >= 4]; no_ = (_pl(g_).split() or [""])[0]
        sc -= min(2.0, 0.05 * sum(1 for x in nada if cl_ and all(w in x for w in cl_) and no_ in x))   # resta 0,05 por cada búsqueda ya hecha SIN resultado que nombra a la persona (tope 2)
        pts.append((sc, k, i, y, [x.get("id") for x in mi], [j for j in (0, 1) if p[j] not in I]))
    # rotación: los que ya se han investigado en esta ronda no vuelven hasta que se hayan investigado todos los demás
    hechos = lee(d / "objetivos-hechos.json", {}).get("hechos", {})
    def nuevo(i): return i not in hechos   # un objetivo investigado no vuelve hasta que se hayan investigado todos los demás
    cand = [x for x in pts if nuevo(x[2])]
    if not cand and pts:
        hechos = {}; cand = pts
        try: json.dump({"hechos": {}}, open(d / "objetivos-hechos.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        except OSError: pass
    elegidos = sorted(cand, key=lambda x: -x[0])[:n]   # solo por puntuación, sin alternar entre ramas
    out = []
    for sc, k, i, y, ids, falta in elegidos:
        if True:
            out.append(f"{nom(i)} ({i}, {'rama paterna' if k == 0 else 'rama materna'}{', nacido hacia ' + str(y) if y else ''}; falta: {' y '.join(['padre', 'madre'][j] for j in falta)}{'; indicios: ' + ', '.join(ids) if ids else ''}{'; en el árbol sin confirmar (verifícalos, no los des por buenos): ' + ', '.join(nombres[p] for p in padres(i) if p in tent) if any(p in tent for p in padres(i)) else ''})")
    return out
# ---------- contexto por objetivo y archivo de Pistas (para no leer megabytes en cada sesión) ----------
def _pl(s): return re.sub(r"[^a-z0-9]+", " ", "".join(c for c in unicodedata.normalize("NFD", str(s).lower()) if unicodedata.category(c) != "Mn")).strip()
def repo_de(s):   # nombre corto del repositorio de una búsqueda (para contar cuántas van a cada sitio)
    s = str(s or "").lower().strip()
    if "familysearch" in s or "family search" in s: return "FamilySearch"
    if "web general" in s or s.startswith(("google", "búsqueda web")): return "búsqueda web general"
    return re.split(r"\s*[(,]", s, 1)[0][:50] or "(sin sitio)"
def reparto_repos(bus):
    """Cuántas de estas búsquedas fueron a cada repositorio. FamilySearch es uno más: si ya lleva más de un tercio, hay que probar otros."""
    c = {}
    for x in bus: r = repo_de(x.get("sitio")); c[r] = c.get(r, 0) + 1
    if not c: return "## Repositorios ya probados\n- (ninguno: empieza por los archivos del lugar, no solo por FamilySearch)"
    n = sum(c.values()); fs = c.get("FamilySearch", 0)
    L = ["## Repositorios ya probados (número de búsquedas)"] + [f"- {r}: {k}" for r, k in sorted(c.items(), key=lambda z: -z[1])]
    if fs * 3 > n: L.append(f"- **FamilySearch lleva {fs} de {n} búsquedas: es un repositorio más, no el único. Antes de otra búsqueda ahí, prueba al menos uno que NO esté en esta lista** (archivo del lugar, diocesano, provincial, municipal, prensa, archivos de otro país).")
    return "\n".join(L)
def contexto(d, o):
    """Escribe contexto-sesion.md: lo que ya consta de este antepasado (búsquedas hechas, indicios abiertos, últimas pistas). La IA lo lee primero y busca en los ficheros grandes con Grep, sin leerlos enteros."""
    m = re.search(r"\((\S+?),", o or "")
    if not m: return
    i = m[1]; ged = (d / "arbol.ged").read_text(encoding="utf-8")
    b = re.search(rf"^0 @{re.escape(i)}@ INDI\n((?:[1-9].*\n?)*)", ged, re.M); n = re.search(r"^1 NAME (.*)$", b[1], re.M) if b else None
    if not n: return
    g, _, ap = n[1].partition("/"); ap = ap.split("/")[0]
    claves = [w for w in _pl(ap).split() if len(w) >= 4]; nombre = _pl(g).split()[:1]
    def puntos(txt):
        x = _pl(txt); return (3 if _pl(i) in x.split() else 0) + sum(1 for w in claves if w in x) + (1 if nombre and nombre[0] in x else 0)
    def mejores(L, f, k):
        p = [(puntos(f(x)), j, x) for j, x in enumerate(L)]; p = [z for z in p if z[0] >= min(2, len(claves) or 1)]
        return [x for _, _, x in sorted(p, key=lambda z: (-z[0], -z[1]))[:k]]
    bus = mejores(lee(d / "busquedas.json", []), lambda x: f"{x.get('termino','')} {x.get('detalle','')}", 30)
    ind = mejores([x for x in lee(d / "indicios.json", []) if x.get("estado") == "abierto"], lambda x: f"{x.get('titulo','')} {x.get('motivo','')} {' '.join(x.get('personas') or [])}", 12)
    pis = (d / "Pistas.md").read_text(encoding="utf-8") if (d / "Pistas.md").exists() else ""
    sec = re.split(r"(?m)^(?=## )", pis)[1:]; pi = mejores(sec, lambda x: x, 5)
    L = [f"# Lo que ya consta de este antepasado ({i})", "Lo genera el lanzador al empezar la sesión con lo que coincide en nombre o apellidos. **Léelo antes que nada.** No es todo: antes de cada búsqueda nueva, comprueba con Grep en `busquedas.json` el sitio y el término, y en `Pistas.md` el nombre. No leas esos ficheros enteros.", "", f"## Búsquedas ya hechas ({len(bus)})"]
    L += [f"- {x.get('fecha','')} · {x.get('sitio','')} · «{x.get('termino','')}» · {x.get('resultado','')}" + (f" — {str(x.get('detalle',''))[:200]}" if x.get("detalle") else "") for x in bus] or ["- (ninguna)"]
    L += ["", reparto_repos(bus)]
    L += ["", f"## Indicios abiertos relacionados ({len(ind)})"]
    L += [f"- {x.get('id')} [{x.get('grado','')}] {x.get('titulo','')} — falta: {str(x.get('falta',''))[:200]}" + "".join(f"\n    · pendiente: {h.get('paso','')[:160]} — {str(h.get('nota',''))[:200]}" for h in (x.get("hoja") or []) if h.get("estado") == "pendiente") for x in ind] or ["- (ninguno)"]
    L += ["", f"## Últimas secciones de Pistas.md que lo nombran ({len(pi)})"] + [s.strip()[:1500] + ("…" if len(s.strip()) > 1500 else "") + "\n" for s in pi]
    (d / "contexto-sesion.md").write_text("\n".join(L) + "\n", encoding="utf-8")
def texto_tema(d, txt):
    """Lo que YA consta en nuestros ficheros sobre un tema libre (búsquedas, indicios, Pistas, transcripciones, historias y notas del árbol): se busca por las palabras del tema, sin leer nada entero."""
    parar = {"para", "como", "entre", "sobre", "desde", "hasta", "tiene", "cuando", "donde", "porque", "este", "esta", "esos", "esas", "del", "una", "unos", "unas", "tío", "tía"}
    ws = [w for w in _pl(txt).split() if len(w) >= 4 and w not in parar]
    if not ws: return ""
    raiz = [w[:max(4, len(w) - 2)] for w in ws]; minimo = 1 if len(ws) <= 2 else 2
    import difflib
    def pts(t):   # cuántas palabras del tema salen en el texto: por el comienzo (plurales) o parecidas (mantilla ≈ matilla)
        x = set(_pl(t).split()); n = 0
        for w, r in zip(ws, raiz):
            if any(p.startswith(r) for p in x) or any(abs(len(p) - len(w)) <= 2 and p[:1] == w[:1] and difflib.SequenceMatcher(None, w, p).ratio() >= 0.86 for p in x): n += 1
        return n
    def top(L, f, k):
        p = [(pts(f(x)), j, x) for j, x in enumerate(L)]; return [x for s, _, x in sorted([z for z in p if z[0] >= minimo], key=lambda z: (-z[0], -z[1]))[:k]]
    def trozo(t, n=220):
        for l in t.splitlines():
            if pts(l) >= 1: return re.sub(r"\s+", " ", l).strip()[:n]
        return ""
    R = [f"# Lo que ya consta en nuestros ficheros sobre el tema «{txt}»", "Lo genera el lanzador buscando las palabras del tema (" + ", ".join(ws) + ") en lo que ya tenemos. **Léelo antes de abrir nada en la web.** Si no sale nada, dilo al administrador y empieza desde cero. Antes de cada búsqueda nueva, comprueba con Grep en `busquedas.json` el sitio y el término.", ""]
    bus = top(lee(d / "busquedas.json", []), lambda x: f"{x.get('termino','')} {x.get('detalle','')}", 25)
    R += [reparto_repos(bus), ""]
    R += [f"## Búsquedas ya hechas ({len(bus)})"] + [f"- {x.get('fecha','')} · {x.get('sitio','')} · «{x.get('termino','')}» · {x.get('resultado','')}" + (f" — {str(x.get('detalle',''))[:200]}" if x.get("detalle") else "") for x in bus] + [""]
    ind = top([x for x in lee(d / "indicios.json", []) if isinstance(x, dict)], lambda x: f"{x.get('titulo','')} {x.get('motivo','')} {x.get('falta','')}", 10)
    R += [f"## Indicios relacionados ({len(ind)})"] + [f"- {x.get('id')} [{x.get('estado','abierto')}] {x.get('titulo','')} — falta: {str(x.get('falta',''))[:200]}" for x in ind] + [""]
    pis = "".join((d / f).read_text(encoding="utf-8") for f in ("Pistas.md", "Pistas-archivo.md") if (d / f).exists())
    sec = top(re.split(r"(?m)^(?=## )", pis)[1:], lambda x: x, 5)
    R += [f"## Secciones de Pistas.md que lo nombran ({len(sec)})"] + [s.strip()[:1200] + ("…" if len(s.strip()) > 1200 else "") + "\n" for s in sec]
    docs = []
    for f in sorted((d / "Documentos").glob("*.md")) if (d / "Documentos").is_dir() else []:
        try: t = f.read_text(encoding="utf-8")
        except OSError: continue
        s = pts(t)
        if s >= minimo: docs.append((s, f.name, trozo(t)))
    docs = sorted(docs, key=lambda z: -z[0])[:8]
    R += [f"## Transcripciones que lo mencionan ({len(docs)})"] + [f"- {n[:-3]} — «{tr}»" for _, n, tr in docs] + [""]
    his = []
    for f in sorted((d / "Historias").glob("*.json")) if (d / "Historias").is_dir() else []:
        for h in lee(f, []):
            if isinstance(h, dict) and pts(f"{h.get('titulo','')} {h.get('texto','')}") >= minimo: his.append((f.stem, h))
    R += [f"## Historias que lo nombran ({len(his[:5])})"] + [f"- {i} · {h.get('fecha','')} · {h.get('titulo','')}: {str(h.get('texto',''))[:200]}" for i, h in his[:5]] + [""]
    try: g = (d / "arbol.ged").read_text(encoding="utf-8", errors="replace")
    except OSError: g = ""
    nt = []
    for m in re.finditer(r"^0 @([^@]+)@ INDI\n((?:[1-9].*\n?)*)", g, re.M):
        for l in re.findall(r"^\d NOTE (.*)", m[2], re.M):
            if pts(l) >= minimo: nt.append(f"- {m[1]} {re.sub(r'[/]', '', (re.search(r'^1 NAME (.*)', m[2], re.M) or [0, ''])[1])}: {l[:220]}")
    R += [f"## Notas del árbol que lo nombran ({len(nt[:8])})"] + nt[:8]
    return "\n".join(R) + "\n"
def contexto_tema(d, txt):
    try: (d / "contexto-sesion.md").write_text(texto_tema(d, txt), encoding="utf-8")
    except Exception as e: dime("No pude preparar el contexto del tema:", e)
def archiva_pistas(d, limite=150_000, conserva=12):
    """Pistas.md solo crece: pasa las secciones antiguas a Pistas-archivo.md (se siguen pudiendo buscar con Grep). Comprueba que nada se pierde antes de sustituir el fichero."""
    f = d / "Pistas.md"
    try: t = f.read_bytes().decode("utf-8")
    except OSError: return
    if len(t.encode("utf-8")) <= limite: return
    partes = re.split(r"(?m)^(?=## )", t)
    if len(partes) <= conserva + 1: return
    cab, secs = partes[0], partes[1:]; viejas, nuevas = secs[:-conserva], secs[-conserva:]
    a = d / "Pistas-archivo.md"; previo = a.read_bytes().decode("utf-8") if a.exists() else ""
    nuevo_arch = previo + ("" if not previo or previo.endswith("\n") else "\n") + "".join(viejas)
    a.write_bytes(nuevo_arch.encode("utf-8"))
    if a.read_bytes().decode("utf-8") != nuevo_arch or cab + "".join(viejas) + "".join(nuevas) != t: dime("No archivo Pistas.md: la comprobación no cuadra."); return
    tmp = d / "Pistas.md.tmp"; tmp.write_bytes((cab + "".join(nuevas)).encode("utf-8")); os.replace(tmp, f)
    dime(f"Pistas.md: {len(viejas)} secciones antiguas pasadas a Pistas-archivo.md.")
def marca_hecho(d, o, busquedas=0, algo=False):
    m = re.search(r"\((\S+?),", o or "")
    if not m: return
    f = d / "objetivos-hechos.json"; h = lee(f, {}).get("hechos", {})
    h[m[1]] = {"fecha": HOY, "busquedas": busquedas, "resultado": "algo" if algo else "nada"}
    try: json.dump({"hechos": h}, open(f, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    except OSError: pass
def foco_uno(o, k, n):
    return f"FOCO DE ESTA SESIÓN (objetivo {k} de {n}): tu objetivo PRINCIPAL es encontrar los padres de este antepasado, que aún no los tiene en el árbol: {o}.{' Como el objetivo trae personas sin confirmar, tu objetivo es VINCULAR a esta persona confirmada con ellas: busca el documento que las una a ella (o que las desmienta).' if 'sin confirmar' in o else ''} Dedica la sesión a él y recorre la escalera de insistencia (3-ter) por tandas, con los puntos de control de 3-quater (al acabar cada peldaño o cada ~40 búsquedas pregunta «¿sigo o cierro?»); lo que no recorras déjalo anotado como pendiente para la siguiente sesión, sin darlo por hecho. Lo que encuentres por el camino sobre sus hermanos, hijos, cónyuges u otros parientes, con documento, también enriquece el árbol y es pista para llegar a los padres: descárgalo, proponlo o anótalo como indicio igual que lo demás, aunque no sean los padres. Antes de nada lee `contexto-sesion.md` (lo que ya consta de esta persona: búsquedas hechas, indicios, últimas pistas) y no leas enteros `Pistas.md` ni `busquedas.json`: usa Grep. Las reglas de siempre siguen en vigor (primero fallecidos; adultos vivos solo después y en documentos oficiales, nunca menores ni datos de contacto; los árboles de terceros solo como pista, nunca como prueba). Antes de cerrar: sitios.md y las comprobaciones 9-bis de navegar.md."
def foco(d):
    if os.environ.get("ARBOL_FOCO"): return "FOCO DE ESTA SESIÓN (pedido por la familia, no elijas otro objetivo): " + os.environ["ARBOL_FOCO"] + " Es una búsqueda de documentos históricos oficiales sobre lo que pide la familia, sea una persona, un lugar, una época, un hecho o un objeto; no es una gestión real con nadie. Aplica igualmente todas las reglas de navegar.md (solo fuentes oficiales, nada de personas vivas). Si te falta algo para empezar (quién, cuándo, dónde), pregunta al administrador qué sabe en lugar de descartar el foco. PRIMERO mira lo que ya consta: lee `contexto-sesion.md` (lo que ya tenemos sobre el tema) y, si no basta, busca con Grep las palabras clave del tema en `Documentos/*.md`, `Pistas.md`, `indicios.json` e `Historias/`; cuéntale al administrador lo que hay (o que no hay nada) ANTES de abrir nada en la web. Cuando termines con esto, dile al administrador lo que hallaste y que escriba /exit. "
    if os.environ.get("ARBOL_CONCRETAR"): return ("FOCO DE ESTA SESIÓN: SOLO concretar películas de FamilySearch. Busca en `fuentes.json` las entradas de `centro_pendiente` y las tarjetas con `estado` `por_concretar`. Para cada una, aplica el paso 2a-ter-bis de navegar.md: averigua el lugar, la ficha del Catálogo, la fila y la PELÍCULA concreta (y la imagen si el visor la da). Cuando la tengas, pasa la entrada a `centro` con todos sus campos (lugar, catalogo, fila, pelicula, microfilm, imagen, buscar, nota) y, si la tarjeta estaba `por_concretar`, ponla en `pendiente`. Si no puedes concretarla, déjala donde está con una frase de qué falta y NO la muestres. No busques otros antepasados ni otros documentos: cuando termines con todas, dile al administrador que escriba /exit. ")
    o = "; ".join(objetivos(d))
    return ("FOCO DE ESTA SESIÓN: tu objetivo es SIEMPRE ampliar generaciones: encontrar los padres de los antepasados que aún no los tienen. Estos son los objetivos que el lanzador ha elegido por prioridad y facilidad, en este orden: " + o + ". Dedica la sesión a ellos, uno tras otro, y no pases al siguiente hasta terminar una tanda de la escalera de insistencia (3-ter) con el actual y hacer el punto de control de 3-quater (lo que quede, anotado como pendiente); si terminas con ellos, elige tú el siguiente extremo de línea. " if o else "FOCO DE ESTA SESIÓN: tu objetivo es SIEMPRE ampliar generaciones: encontrar los padres de los antepasados que aún no los tienen. ") + "Las reglas de siempre siguen en vigor (primero fallecidos; adultos vivos solo después y en documentos oficiales, nunca menores ni datos de contacto; los árboles de terceros solo como pista, nunca como prueba). Antes de cerrar: sitios.md y las comprobaciones 9-bis de navegar.md."
MAGIA = {".pdf": (b"%PDF",), ".jpg": (b"\xff\xd8\xff",), ".jpeg": (b"\xff\xd8\xff",), ".png": (b"\x89PNG",), ".tif": (b"II*\x00", b"MM\x00*"), ".tiff": (b"II*\x00", b"MM\x00*")}
def es_real(f):   # el contenido tiene que ser lo que dice la extensión (una página web de error guardada como .pdf no vale)
    m = MAGIA.get(f.suffix.lower())
    try: return not m or f.read_bytes()[:8].startswith(m)
    except OSError: return False
def recoge_descargas(d, antes, t0, p0="", obj=""):  # lo que la IA descargó con Chrome pasa de Descargas a Documentos (solo PDF/imagen, ≤25 MB, nombres sencillos, nada idéntico a lo que ya hay)
    dl = Path.home() / "Downloads"; ok = []
    for f in sorted(dl.iterdir()) if dl.is_dir() else []:
        if f.name in antes or not f.is_file() or f.suffix.lower() not in TIPOS or f.stat().st_size > 25 * 2**20 or f.stat().st_mtime < t0: continue
        if not re.fullmatch(r"[A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ _.,()-]+", f.name): continue
        if not es_real(f): dime("No se mueve (su contenido no es", f.suffix.lower(), "de verdad, parece una página de error):", f.name); continue
        h = hashlib.sha256(f.read_bytes()).hexdigest()
        if any(g.is_file() and g.stat().st_size == f.stat().st_size and hashlib.sha256(g.read_bytes()).hexdigest() == h for g in (d / "Documentos").iterdir()): continue
        n, i = f.name, 1   # mismo nombre pero otro contenido (p. ej. «byte.jpeg» del visor): se guarda con nombre nuevo, sin pisar ni dejarlo atrás
        while (d / "Documentos" / n).exists(): i += 1; n = f"{f.stem} ({i}){f.suffix}"
        if n != f.name: dime("Ya había otro archivo llamado", f.name, "con distinto contenido; se guarda como", n)
        ok.append((f, n))
    if len(ok) > 40: dime(f"Descargas: {len(ok)} archivos nuevos (demasiados), no se mueve nada"); return
    L = lee(d / "descargas.json", []); P = lee(d / "propuestas.json", []); sin = []
    for f, n in ok:
        shutil.move(str(f), str(d / "Documentos" / n))
        L = [x for x in L if x.get("archivo") != n]; L.append({"archivo": n, "fecha": HOY, "origen": "IA con Chrome", "estado": "pendiente"})
        if not any(str(p.get("fuente", "")).endswith("/" + n) for p in P):  # red de seguridad: si la IA no creó la propuesta, se crea una básica
            u = t = ""
            try:
                pis = (d / "Pistas.md").read_text(encoding="utf-8"); nuevo = pis[len(p0):] if p0 and pis.startswith(p0[:2000]) else pis
                quita = lambda x: re.sub(r"[^a-z0-9]+", " ", "".join(c for c in unicodedata.normalize("NFD", x.lower()) if unicodedata.category(c) != "Mn")).strip()
                cl = quita(f.stem); ls = [l.strip() for l in nuevo.splitlines()]
                for l in ls:   # 1) la línea «Descargado: nombre ← url, institución» (formato pedido a la IA)
                    m = re.search(r"Descargado: " + re.escape(f.name) + r"\s*←\s*(\S+?),\s*(.*)", l)
                    if m: u, t = m[1], m[2]
                if not t and cl:   # 2) si no, la línea de las notas de esta sesión que nombra el archivo
                    for l in ls:
                        if cl in quita(l): t = re.sub(r"^[-*\s]+", "", l)[:500]; u = (re.search(r"https?://[^\s)»]+", l) or [""])[0]; break
            except Exception: pass
            P.append({"url": u, "persona": "", "campo": "DOCUMENTO", "valor": "", "fuente": "Documentos/" + n, "descargado": True, "titulo": re.sub(r"[_ ]+", " ", f.stem).strip() or n, "menciona": "", "motivo": ("Descargado con Chrome. Según las notas de la IA: " + t + " Aún no se ha leído.") if t else "Descargado con Chrome" + (f" durante la búsqueda de {obj.split(' (')[0]}" if obj else "") + ", sin explicación de la IA."})
            if not t: sin.append(n)
        dime("Descargado y movido a Documentos:", n)
    json.dump(L, open(d / "descargas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1); json.dump(P, open(d / "propuestas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if sin:   # la familia decide con el título y el motivo delante: si la IA no explicó el documento, se le echa un vistazo breve (solo las primeras páginas)
        dime("Leyendo las primeras páginas de", len(sin), "documento(s) sin explicación para ponerles título…")
        llama("Estos documentos de la carpeta Documentos/ los descargó otra sesión sin explicar qué son: " + "; ".join(sin) + ". Para cada uno abre SOLO sus primeras 3 páginas (con Read; si es PDF, pages \"1-3\") y, en propuestas.json, en la propuesta DOCUMENTO cuya `fuente` es ese archivo, cambia SOLO estos campos con Edit: `titulo` (qué es, de dónde y de qué año, por ejemplo «Padrón de habitantes de 1880, calle X»; nunca el nombre del archivo), `menciona` (los nombres de personas que se lean, tal como están escritos; vacío si ninguno) y `motivo` (una o dos frases sencillas: qué documento es y de qué trata; no lo compares con el árbol). Si no se lee, dilo en `motivo`. No cambies nada más ni otras propuestas. Nadie te va a contestar. Termina con una frase.", d)
def CMD(o, k, n):   # orden que lanza la sesión de Claude con Chrome para un objetivo
    d = carpeta(); m = os.environ.get("ARBOL_MODELO") or lee(APP / "config.json", {}).get("modelo")
    return [claude(), "Sigue al pie de la letra las instrucciones del fichero navegar.md de esta carpeta. Esta sesión es interactiva: el administrador está delante, pregúntale lo que haga falta decidir y espera su respuesta. Empieza diciéndole tu plan. Cuando termines, dile al administrador que, si está conforme, escriba /exit para cerrar la sesión (así se recogen las descargas). " + (foco_uno(o, k, n) if o else foco(d)), "--chrome", *limpio(), *(["--model", m] if m else []), "--permission-mode", "acceptEdits", "--allowedTools"] + "Read,Write,Edit,Glob,Grep,mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__tabs_close_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__read_page,mcp__claude-in-chrome__find,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__form_input".split(",")
def tareas_chrome(r, lista):
    """Lo que el administrador escribe en el menú de Chrome: vacío = el primero de la lista; solo números = esos de la lista; el resto (separado por «;») = nombres, IDs o temas libres."""
    if not r: return [("obj", lista[0])] if lista else [("plan", None)]
    out = []
    for x in re.split(r"\s*;\s*", r):   # cada trozo, por separado: solo números = de la lista; lo demás = nombre, ID o tema libre
        if not x: continue
        if re.fullmatch(r"[\d,\s]+", x): out += [("obj", lista[i]) for i in dict.fromkeys(int(y) - 1 for y in re.findall(r"\d+", x) if 0 < int(y) <= len(lista))]
        else: out.append(("txt", x))
    return out
def persona_elegida(d, x):
    """(ID, nombre, aviso): si el texto es el ID o el nombre completo de UNA persona del árbol fallecida → (ID, nombre, ""); si encaja con varias o es una viva → aviso; si no encaja con ninguna es un tema libre → ("", "", "")."""
    try: g = (d / "arbol.ged").read_text(encoding="utf-8", errors="replace")
    except OSError: return "", "", ""
    I = {m[1]: m[2] for m in re.finditer(r"^0 @([^@]+)@ INDI\n((?:[1-9].*\n?)*)", g, re.M)}
    nom = lambda b: re.sub(r"\s+", " ", (re.search(r"^1 NAME (.*)", b, re.M) or [0, ""])[1].replace("/", " ")).strip()
    x = x.strip(); q = _pl(x).split()
    ids = [x] if x in I else [i for i, b in I.items() if len(q) >= 2 and all(w in _pl(nom(b)).split() for w in q) and "_SINCONF PERSONA" not in b]
    if not ids: return "", "", ""
    if len(ids) > 1: return "", "", "Hay " + str(len(ids)) + " personas que encajan: " + "; ".join(f"{nom(I[i])} ({i})" for i in ids[:6]) + ". Escribe el ID o el nombre completo."
    b = I[ids[0]]; y = re.search(r"1 BIRT\n(?:2 .*\n)*?2 DATE .*?(\d{4})", b)
    F = {m[1]: m[2] for m in re.finditer(r"^0 @([^@]+)@ FAM\n((?:[1-9].*\n?)*)", g, re.M)}
    def hijo_antiguo():   # un hijo o hija nacido antes de 1925: los padres están fallecidos aunque el árbol no tenga sus fechas
        for f in re.findall(r"^1 FAMS @([^@]+)@", b, re.M):
            for h in re.findall(r"^1 CHIL @([^@]+)@", F.get(f, ""), re.M):
                yh = re.search(r"1 BIRT\n(?:2 .*\n)*?2 DATE .*?(\d{4})", I.get(h, ""))
                if yh and int(yh[1]) < 1925: return True
        return False
    if "\n1 DEAT" not in "\n" + b and not (y and int(y[1]) < 1925) and not hijo_antiguo(): return "", "", f"{nom(b)} parece una persona viva o sin fechas: aquí no se busca a personas vivas. Si quieres otra cosa, escríbela como tema."
    return ids[0], nom(b), ""
def cmd_chrome():
    if con_codex(): sys.exit("La sesión con Chrome solo funciona con Claude (usa la extensión Claude in Chrome). Quita ARBOL_IA=codex o «ia» de config.json.")
    r0 = ""   # «chrome foco "9, 16, 5"»: si el foco son solo números, son los de la lista y se entra en el menú con ellos ya elegidos
    if len(sys.argv) > 3 and sys.argv[2] == "foco":
        if re.fullmatch(r"[\d,\s]+", " ".join(sys.argv[3:])): r0 = " ".join(sys.argv[3:]); sys.argv[2:] = []
        else: os.environ["ARBOL_FOCO"] = " ".join(sys.argv[3:])
    conc = len(sys.argv) > 2 and sys.argv[2] in ("concretar", "foco")
    if conc and not os.environ.get("ARBOL_FOCO"): os.environ["ARBOL_CONCRETAR"] = "1"
    d = carpeta(); n = sum(1 for x in lee(d / "fuentes.json", []) if x.get("estado") != "consultada" and str(x.get("url", "")).startswith("http"))
    lista = [] if conc else objetivos(d, 99)
    dime("Se hará una sesión interactiva por cada elección. Al terminar cada una, escribe /exit. La IA te preguntará lo que necesite y NO inicia sesión por ti. Necesitas Chrome con la extensión de Claude, y estar delante.")
    si = lambda t: input(t + " (s/n) ").strip().lower() in ("s", "si", "sí")
    if conc and not si("¿Empezar?"): sys.exit("No se ha hecho nada.")
    cand = candado(d, f"{getpass.getuser()} en {platform.node()}", "sesión con Chrome"); listo = False
    try:
        fresca(d, "navegar.md")
        if not (d / "navegar.md").exists(): sys.exit("Falta navegar.md")
        archiva_pistas(d)
        for x in ("chrome-bloqueos.json", "chrome-bloqueos.txt"):
            try: (d / x).unlink()
            except OSError: pass
        p0 = (d / "Pistas.md").read_text(encoding="utf-8") if (d / "Pistas.md").exists() else ""; dl = Path.home() / "Downloads"; antes = {f.name for f in dl.iterdir()} if dl.is_dir() else set(); t0 = datetime.datetime.now().timestamp(); listo = True
        m = os.environ.get("ARBOL_MODELO") or lee(APP / "config.json", {}).get("modelo")
        def sesion(o, k, n):
            nonlocal p0, antes, t0
            p0 = (d / "Pistas.md").read_text(encoding="utf-8") if (d / "Pistas.md").exists() else ""; antes = {f.name for f in dl.iterdir()} if dl.is_dir() else set(); t0 = datetime.datetime.now().timestamp()
            b0 = len(lee(d / "busquedas.json", []))
            if o:
                try: contexto(d, o)
                except Exception as e: dime("No pude preparar el contexto de la sesión:", e)
            dime(f"Objetivo {k} de {n}: {o}" if o else "Sesión con Chrome")
            subprocess.run(CMD(o, k, n), cwd=d)
            nuevas = lee(d / "busquedas.json", [])[b0:]
            try: recoge_descargas(d, antes, t0, p0, o); sub("unir.py", d); sub("recortar.py", d)   # recortar: los PDF largos se quedan solo con las páginas marcadas, tras cada sesión
            except BaseException as e: dime("No pude recoger las descargas:", e)
            if nuevas: dime("Reparto de las búsquedas de esta sesión:", "; ".join(f"{r} {k}" for r, k in sorted(((r, sum(1 for b in nuevas if repo_de(b.get("sitio")) == r)) for r in {repo_de(b.get("sitio")) for b in nuevas}), key=lambda z: -z[1])))
            if not o: return
            marca_hecho(d, o, len(nuevas), any(b.get("resultado") == "algo" for b in nuevas))
            dime(f"Objetivo {k} terminado: {len(nuevas)} búsquedas registradas" + (f", {sum(1 for b in nuevas if b.get('resultado') == 'algo')} con algo." if nuevas else "."))
        if conc:
            if os.environ.get("ARBOL_FOCO"): contexto_tema(d, os.environ["ARBOL_FOCO"])
            sesion(None, 1, 1)
        else:
            while True:   # menú: se elige de quién tratar, se hace, y se vuelve a ofrecer la lista por si se cambia de foco
                lista = objetivos(d, 99)
                dime("\nAntepasados a los que les faltan los padres, por orden de prioridad (los ya investigados en esta ronda no salen):" if lista else "\nNo quedan antepasados sin padres por investigar en esta ronda.")
                for j, o in enumerate(lista, 1): dime(f"  {j}. {o}")
                r = r0 if r0 else input("\n¿De quién quieres tratar? Escribe números de la lista (1,3), o un nombre completo o un ID, o un tema libre (la venta de la mantilla). Varios, separados por «;». Intro = el primero de la lista; «fin» = terminar: ").strip()
                if r.lower() in ("fin", "salir", "no", "n"): break
                r0 = ""
                for tipo, x in tareas_chrome(r, lista):
                    if tipo == "obj": sesion(x, 1, 1); continue
                    if tipo == "plan": sesion(None, 1, 1); continue
                    pid, nm, msg = persona_elegida(d, x)
                    if msg: dime(msg); continue
                    for f in ("contexto-sesion.md",):
                        try: (d / f).unlink()
                        except OSError: pass
                    if pid:
                        try: contexto(d, f"{nm} ({pid}, elegida por la familia)")
                        except Exception as e: dime("No pude preparar el contexto de la sesión:", e)
                        os.environ["ARBOL_FOCO"] = f"Reúne los documentos oficiales que haya sobre {nm} ({pid}): nacimiento o bautismo, matrimonio, hijos, defunción, testamento, padrones y cualquier documento que la nombre; y, si al hacerlo aparecen sus padres, también quiénes fueron."
                    else: contexto_tema(d, x); os.environ["ARBOL_FOCO"] = x
                    try: sesion(None, 1, 1)
                    finally: os.environ.pop("ARBOL_FOCO", None)
        dime("Sesión terminada.")
    finally:   # también si se cierra la ventana
        if listo:
            try: recoge_descargas(d, antes, t0, p0); sub("unir.py", d); sub("recortar.py", d)
            except BaseException as e: dime("No pude recoger las descargas:", e)
        try: cand.unlink()
        except Exception: pass

def cmd_url(u):
    p = urllib.parse.urlparse(u); x = urllib.parse.unquote((p.netloc + p.path).strip("/"))
    if x in ("analizar", "pasada"): return cmd_pasada()
    if x == "chrome": return cmd_chrome()
    m = re.fullmatch(r"doc/([^/\\]{1,200})", x)
    if m and not m[1].startswith("."): return cmd_doc(m[1])
    m = re.fullmatch(r"docs/(todos|[0-9a-f]{8}(?:,[0-9a-f]{8}){0,199})", x)
    if m: return cmd_docs(m[1])
    sys.exit("Orden no permitida.")

if __name__ == "__main__":
    a = sys.argv[1:] or ["ayuda"]
    if a[0] != "ayuda": actualiza()
    {"config": cmd_config, "chrome": cmd_chrome, "analizar": cmd_pasada, "pasada": cmd_pasada}.get(a[0], lambda: cmd_url(a[1]) if a[0] == "url" and len(a) > 1 else cmd_doc(a[1]) if a[0] == "doc" and len(a) > 1 else dime(__doc__))()
