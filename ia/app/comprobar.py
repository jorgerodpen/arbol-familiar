# Comprobación automática de lo que escribe la IA. Se ejecuta en la carpeta de Drive al terminar cada pasada.
# Solo LEE: escribe comprobacion.json (lista de avisos {tipo, msg}) que la web muestra en «Avisos». No arregla nada.
import re, os, re, json, unicodedata, sys
NFC = lambda x: unicodedata.normalize("NFC", x)
def lee(f, d):
    try: return json.load(open(f, encoding="utf-8"))
    except Exception: return d
av = []
def A(t, m, k=None): av.append({"tipo": t, "msg": m, **({"k": k} if k else {})})   # k: clave estable para «Está bien así» (si el texto cambia, por ejemplo al cambiar el número de personas, el aviso revisado no vuelve)
ged = open("arbol.ged", encoding="utf-8", errors="replace").read()
ind, fam = {}, {}
for m in re.finditer(r"^0 @([^@]+)@ (INDI|FAM)\n((?:[1-9].*\n?)*)", ged, re.M):
    (ind if m.group(2) == "INDI" else fam)[m.group(1)] = m.group(3)
def anios(b, tag):
    m = re.search(r"^1 %s\n(?:2 .*\n)*?2 DATE ([^\n]*)" % tag, b, re.M)
    if not m: return None
    ys = [int(y) for y in re.findall(r"\b(\d{4})\b", m.group(1))]
    if not ys: return None
    d = m.group(1).upper()
    if d.startswith(("ABT", "EST", "CAL")): return (min(ys) - 3, max(ys) + 3)
    if d.startswith("BEF"): return (ys[0] - 60, ys[0])
    if d.startswith("AFT"): return (ys[0], ys[0] + 60)
    return (min(ys), max(ys))
def nom(i):
    m = re.search(r"^1 NAME (.*)", ind.get(i, ""), re.M)
    return re.sub(r"\s+", " ", m.group(1).replace("/", " ")).strip() if m else i
nac = {i: anios(b, "BIRT") for i, b in ind.items()}; mue = {i: anios(b, "DEAT") for i, b in ind.items()}
# 1. referencias rotas en el árbol
for i, b in ind.items():
    for r in re.findall(r"^1 (?:FAMC|FAMS) @([^@]+)@", b, re.M):
        if r not in fam: A("árbol", f"{nom(i)} apunta a una familia que no existe ({r}).")
for f, b in fam.items():
    for r in re.findall(r"^1 (?:HUSB|WIFE|CHIL) @([^@]+)@", b, re.M):
        if r not in ind: A("árbol", f"La familia {f} nombra a una persona que no existe ({r}).")
# 2. fechas imposibles
for i in ind:
    n, d = nac.get(i), mue.get(i)
    pass  # «murió antes de nacer» y «más de 110 años» ya los avisa la web
for f, b in fam.items():
    pad = re.findall(r"^1 (?:HUSB|WIFE) @([^@]+)@", b, re.M); hij = re.findall(r"^1 CHIL @([^@]+)@", b, re.M)
    pm = re.search(r"^1 HUSB @([^@]+)@", b, re.M); mm = re.search(r"^1 WIFE @([^@]+)@", b, re.M)
    for h in hij:
        hn = nac.get(h)
        if not hn: continue
        for p, rol in ((pm and pm.group(1), "padre"), (mm and mm.group(1), "madre")):
            if not p: continue
            if p == h: A("árbol", f"{nom(h)} figura como su propio {rol}."); continue
            pn, pd = nac.get(p), mue.get(p)
            if pn and hn[1] < pn[0] + 12: A("fechas", f"{nom(h)} ({hn[1]}) nació cuando su {rol} {nom(p)} ({pn[0]}) tenía menos de 12 años o no había nacido.")
            if pn and rol == "madre" and hn[0] > pn[1] + 55: A("fechas", f"{nom(h)} ({hn[0]}) nació cuando su madre {nom(p)} ({pn[1]}) tendría más de 55 años.")
            if pd and hn[0] > pd[1] + (1 if rol == "padre" else 0): A("fechas", f"{nom(h)} ({hn[0]}) nació después de morir su {rol} {nom(p)} ({pd[1]}).")
# 3. archivos y personas citados
docs = {NFC(n) for n in os.listdir("Documentos")} if os.path.isdir("Documentos") else set()
def arch(s): return [NFC(x.strip().split("Documentos/")[-1]) for x in str(s or "").split(";") if x.strip()]
for p in lee("propuestas.json", []):
    c = p.get("campo", "")
    if c in ("DOCUMENTO", "VINCULAR"):
        for a in arch(p.get("fuente")):
            if a and a not in docs and not a.startswith("http"): A("propuestas", f"La propuesta {c} «{str(p.get('titulo') or p.get('valor'))[:50]}» cita un archivo que no está en Documentos: {a}")
    if c not in ("DOCUMENTO",) and not str(p.get("fuente", "")).strip() and not str(p.get("motivo", "")).strip(): A("propuestas", f"Una propuesta {c} no tiene fuente ni motivo.")
    if c == "EVENTO" and p.get("tipo") not in ("BAPM", "BURI", "RESI", "OCCU", "EMIG", "CENS"): A("propuestas", f"Una propuesta EVENTO trae un tipo de hecho no válido: {p.get('tipo')}")
    if p.get("persona") and p["persona"] not in ind and c not in ("PARIENTE",): A("propuestas", f"Una propuesta {c} habla de una persona que no está en el árbol ({p['persona']}).")
for n, ids in lee("vinculos.json", {}).items():
    if NFC(n) not in docs: A("vínculos", f"Hay un vínculo con un documento que ya no existe: {n}")
    for i in ids:
        if i not in ind: A("vínculos", f"El documento {n} está vinculado a una persona que no existe ({i}).")
import glob
for f in glob.glob("Historias/*.json"):
    for h in lee(f, []):
        for i in [os.path.basename(f)[:-5]] + list(h.get("personas", [])):
            if i not in ind: A("historias", f"La historia «{h.get('titulo','')[:50]}» nombra a una persona que no existe ({i}).")
        for a in h.get("fuentes", []):
            if NFC(a) not in docs: A("historias", f"La historia «{h.get('titulo','')[:50]}» cita un documento que no existe: {a}")
FECHA_OK = re.compile(r"^((ABT|EST|CAL|BEF|AFT) )?((\d{1,2} )?(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC) )?\d{4}$|^BET .+ AND .+$|^\d{4}-\d{4}$")
for f in glob.glob("Historias/*.json"):
    for h in lee(f, []):
        d = str(h.get("fecha", "")).strip()
        if not d or d.startswith(("1 JAN ", "1 ENE ")) or not (FECHA_OK.match(d) or re.fullmatch(r"\d{4}-\d{2}(-\d{2})?", d)):
            A("historias", f"La historia «{h.get('titulo','')[:50]}» tiene una fecha rara («{d}»): usa «22 AUG 1931», «AUG 1931» o «1931», y no inventes el día ni el mes si el documento no lo dice.")
for x in lee("indicios.json", []):
    for i in x.get("personas", []):
        if i not in ind: A("indicios", f"El indicio «{x.get('titulo','')[:50]}» nombra a una persona que no existe ({i}).")
    for a in arch(x.get("fuente")):
        if a and a not in docs and not a.startswith("http") and re.search(r"\.(pdf|jpe?g|png|tiff?|zip)$", a, re.I): A("indicios", f"El indicio «{x.get('titulo','')[:50]}» cita un archivo que no existe: {a}")
        elif a and a not in docs and not a.startswith("http"): A("indicios", f"El indicio «{x.get('titulo','')[:50]}» cita en texto una fuente («{a[:60]}»). Si esa página ya está descargada en Documentos, pon en su campo fuente el nombre del fichero (Documentos/<nombre>) para que la web la abra; si no, déjala como está.")
for n in lee("procesados.json", []):
    if NFC(n) not in docs: A("procesados", f"Consta como transcrito un documento que ya no existe: {n}")
    elif not os.path.exists(os.path.join("Documentos", n + ".md")): A("procesados", f"Consta como transcrito pero no tiene su .md: {n}")
# 7. AUDITORÍA: cosas que parecen estar bien pero no cuadran (la IA las repasa en la siguiente pasada; ver «Avisos de la comprobación» en procesar.md)
import unicodedata as _u
_plano = lambda s: "".join(ch for ch in _u.normalize("NFD", s.lower()) if _u.category(ch) != "Mn")
# 7a. documento que dice «coincide» con una persona pero no está vinculado a ella (y no hay ya una propuesta VINCULAR pendiente)
_vinc = {NFC(k): set(v) for k, v in lee("vinculos.json", {}).items()}
_pend = [p for p in lee("propuestas.json", []) + lee("rechazadas.json", []) if p.get("campo") == "VINCULAR"]   # pendientes o ya rechazadas por la familia: no se vuelve a avisar
for n in sorted(docs):
    if not n.endswith(".md"): continue
    try: t = open(os.path.join("Documentos", n), encoding="utf-8").read()
    except OSError: continue
    m = re.search(r"## Personas mencionadas\n(.*?)(?=\n## |\Z)", t, re.S)
    for l in (m.group(1).splitlines() if m else []):
        v = re.search(r"\*\*(coincide|posible|no está|no coincide)\*\*", l, re.I) or re.search(r"→\s*\**\s*(coincide|posible|no está|no coincide)", l, re.I)   # el veredicto de la IA va tras la flecha; «coincide» dentro de la explicación de un «posible» no cuenta
        if (v and v[1].lower() == "coincide") or (not v and re.search(r"\bcoincide\b", l, re.I) and "no coincide" not in l.lower()):
            ids = re.findall(r"\b(I\d+|Im[a-z0-9]{9,11})\b", l[:v.start()] if v else l)
            for i in (ids[:1] if v else set(ids)):   # con veredicto, solo la persona del árbol que va primero: otros familiares citados en la explicación no son el vínculo
                d = n[:-3]
                if i in ind and i not in _vinc.get(d, set()) and not any(p.get("persona") == i and d in str(p.get("fuente", "")) for p in _pend):
                    A("vínculos", f"El documento {d} dice que coincide con {nom(i)} ({i}) pero no está vinculado a esa persona.")
# 7b. el mismo apellido escrito de dos formas: dice cuántas personas tiene cada forma y qué hacer
_ap = {}
for i, b in ind.items():
    m = re.search(r"^1 NAME [^/\n]*/([^/\n]*)/", b, re.M)
    for w in re.findall(r"[^\s/]{4,}", m.group(1) if m else ""): _ap.setdefault(_plano(w).rstrip("s"), {}).setdefault(w, []).append(i)
for k, v in _ap.items():
    if len(v) > 1:
        cuenta = "; ".join(f"«{w}»: {len(ids)} persona{'s' if len(ids) > 1 else ''} ({', '.join(nom(x) for x in ids[:3])}{'…' if len(ids) > 3 else ''})" for w, ids in sorted(v.items()))
        A("apellidos", f"El apellido está escrito de dos formas en el árbol: {' / '.join(sorted(v))}. {cuenta}. Si una forma es errónea, corrígela en la ficha de esas personas (Editar ficha → nombre); si las dos son válidas, pulsa «Está bien así».", "apellidos|" + " / ".join(sorted(v)))
# 7c. la cita de una propuesta debe salir de la transcripción del documento que cita (si no, puede estar inventada o mal copiada)
def _pal(s): return set(w for w in re.sub(r"[^a-z0-9]+", " ", "".join(c for c in unicodedata.normalize("NFD", str(s).lower()) if unicodedata.category(c) != "Mn")).split() if len(w) > 1)
def _cita_ok(p):
    cita, fs = str(p.get("cita", "")).strip(), arch(p.get("fuente"))
    if len(cita) < 12 or not fs or p.get("campo") == "DOCUMENTO": return True
    txt, hay = set(), False
    for f in fs:
        try: txt |= _pal(open(os.path.join("Documentos", f + ".md"), encoding="utf-8").read()); hay = True
        except OSError: pass
    c = _pal(cita)
    return not hay or not c or len(c & txt) / len(c) >= 0.8
for p in lee("propuestas.json", []):
    if not _cita_ok(p): A("propuestas", f"La cita de la propuesta {p.get('campo')} {p.get('tipo', '')} de {nom(p.get('persona', ''))} no aparece en la transcripción del documento: «{str(p.get('cita'))[:70]}». Comprueba que es literal.", "cita|" + str(p.get("persona")) + "|" + str(p.get("tipo")) + "|" + str(p.get("fecha")) + "|" + str(p.get("fuente"))[:60])
# 7c-bis. indicios abiertos que siguen sin hoja de ruta (la pasada debía crearla)
_sh = [x.get("id") for x in lee("indicios.json", []) if x.get("estado", "abierto") == "abierto" and not x.get("hoja") and (x.get("falta") or x.get("motivo"))]
if _sh: A("indicios", f"{len(_sh)} indicio(s) abierto(s) siguen sin hoja de ruta: {', '.join(_sh[:8])}{'…' if len(_sh) > 8 else ''}. La próxima pasada debería crearla.", "sinhoja|" + str(len(_sh)))
# 7d. avisos ya revisados (avisos-ignorados.json): lista de textos sueltos (siempre ignorados) o de {"texto","desde":"AAAA-MM-DD","motivo"}.
# Un aviso ignorado con fecha VUELVE A SALIR si, después de esa fecha, hay un documento nuevo o cambiado que mencione a alguna de las personas del aviso.
import datetime as _dt
_ign = [s for s in lee("avisos-ignorados.json", []) if s]
def _nuevo_desde(desde, ids):
    try: t0 = _dt.datetime.fromisoformat(desde).timestamp()
    except Exception: return False
    for n in docs:
        if n.endswith(".md"):
            p = os.path.join("Documentos", n)
            try:
                if os.path.getmtime(p) > t0 and any(i in open(p, encoding="utf-8").read() for i in ids): return True
            except OSError: pass
    return False
def _ignorado(a):
    for s in _ign:
        t = s if isinstance(s, str) else str(s.get("texto", ""))
        if not t or t not in a["msg"]: continue
        ids = set(re.findall(r"\b(I\d+|Im[a-z0-9]{9,11})\b", a["msg"]))
        if isinstance(s, dict) and s.get("desde") and ids and _nuevo_desde(s["desde"], ids):
            a["msg"] += f" (Se había ignorado el {s['desde']}, pero hay información nueva: {str(s.get('motivo', ''))[:120]})"; return False
        return True
    return False
av = [a for a in av if not _ignorado(a)]
_ok = set((lee("revisado.json", {}) or {}).get("ok", []))   # «Está bien así» pulsado en la web
av = [a for a in av if "chk|" + (a.get("k") or a["msg"]) not in _ok and "chk|" + a["msg"] not in _ok]
# sin repetidos y a fichero
vistos, out = set(), []
for a in av:
    k = a["tipo"] + a["msg"]
    if k not in vistos: vistos.add(k); out.append(a)
nuevo = json.dumps(out, ensure_ascii=False, indent=1)
try: igual = open("comprobacion.json", encoding="utf-8").read() == nuevo
except Exception: igual = False
if not igual: open("comprobacion.json", "w", encoding="utf-8").write(nuevo)
print(f"Comprobación: {len(out)} avisos")
for a in out[:40]: print(f" [{a['tipo']}] {a['msg']}")
