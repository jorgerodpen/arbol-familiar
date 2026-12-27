# Une en UN solo PDF las imágenes JPG de un mismo registro (p. ej. un acta de dos páginas), para que cuente como un documento.
# La IA lo pide con UNA propuesta DOCUMENTO cuyo `fuente` lista las imágenes en orden, separadas por «;».
# Solo une si todas son JPG, existen en Documentos/ y aún no se han transcrito. Las imágenes originales se guardan fuera de Drive.
import json, os, struct, shutil, unicodedata
N = lambda x: unicodedata.normalize('NFC', x)
ORIG = os.path.join(os.environ.get("ARBOL_APP") or os.path.expanduser("~/.arbol-familiar"), "originales-unidos")

def lee(f, d):
    try: return json.load(open(f, encoding="utf-8"))
    except Exception: return d

def jpeg_info(b):
    i = 2
    while i + 9 < len(b):
        if b[i] != 0xFF: i += 1; continue
        m = b[i + 1]
        if m == 0xFF: i += 1; continue
        if m in (0xD8, 0x01) or 0xD0 <= m <= 0xD7: i += 2; continue
        if m in (0xC0, 0xC1, 0xC2):
            _, h, w, c = struct.unpack('>BHHB', b[i + 4:i + 10]); return w, h, c
        i += 2 + struct.unpack('>H', b[i + 2:i + 4])[0]
    raise ValueError("JPEG sin cabecera")

def pdf(imgs):
    out = bytearray(b"%PDF-1.4\n"); off = []
    def obj(n, body):
        off.append((n, len(out))); out.extend(f"{n} 0 obj\n".encode() + body + b"\nendobj\n")
    kids = [3 + 3 * k + 2 for k in range(len(imgs))]
    obj(1, b"<</Type/Catalog/Pages 2 0 R>>")
    obj(2, ("<</Type/Pages/Count %d/Kids[%s]>>" % (len(imgs), " ".join(f"{k} 0 R" for k in kids))).encode())
    for k, b in enumerate(imgs):
        w, h, c = jpeg_info(b); n = 3 + 3 * k
        cs = {1: "/DeviceGray", 3: "/DeviceRGB"}[c]
        obj(n, (f"<</Type/XObject/Subtype/Image/Width {w}/Height {h}/ColorSpace{cs}/BitsPerComponent 8/Filter/DCTDecode/Length {len(b)}>>\nstream\n").encode() + b + b"\nendstream")
        cont = f"q {w} 0 0 {h} 0 0 cm /Im0 Do Q".encode()
        obj(n + 1, f"<</Length {len(cont)}>>\nstream\n".encode() + cont + b"\nendstream")
        obj(n + 2, f"<</Type/Page/Parent 2 0 R/MediaBox[0 0 {w} {h}]/Resources<</XObject<</Im0 {n} 0 R>>>>/Contents {n+1} 0 R>>".encode())
    x = len(out); off.sort(); cnt = off[-1][0] + 1
    out.extend(f"xref\n0 {cnt}\n0000000000 65535 f \n".encode())
    pos = dict(off)
    for n in range(1, cnt): out.extend(f"{pos[n]:010d} 00000 n \n".encode())
    out.extend(f"trailer\n<</Size {cnt}/Root 1 0 R>>\nstartxref\n{x}\n%%EOF".encode())
    return bytes(out)

P = lee("propuestas.json", []); D = lee("descargas.json", [])
hechos = {N(x) for x in lee("procesados.json", [])}
cambio = False
for p in P:
    fl = [x.strip() for x in str(p.get("fuente", "")).split(";") if x.strip()]
    if len(fl) < 2: continue
    nom = [f.split("/")[-1] for f in fl]
    if not all(n.lower().endswith((".jpg", ".jpeg")) and os.path.exists("Documentos/" + n) and N(n) not in hechos and not os.path.exists("Documentos/" + n + ".md") for n in nom): continue
    try: data = [open("Documentos/" + n, "rb").read() for n in nom]; pdfb = pdf(data)
    except Exception as e: print("No se pudo unir", nom, e); continue
    nuevo = os.path.splitext(nom[0])[0] + ".pdf"
    if os.path.exists("Documentos/" + nuevo): continue
    open("Documentos/" + nuevo, "wb").write(pdfb)
    os.makedirs(ORIG, exist_ok=True)
    for n in nom: shutil.move("Documentos/" + n, os.path.join(ORIG, n))
    est = next((x.get("estado") for x in D if x.get("archivo") in nom), "pendiente")
    D = [x for x in D if x.get("archivo") not in nom]; D.append({"archivo": nuevo, "fecha": __import__("datetime").date.today().isoformat(), "origen": "IA con Chrome", "estado": est})
    for q in P:  # cualquier otra propuesta que citara alguna de las imágenes pasa al PDF
        if q is not p and any(str(q.get("fuente", "")).endswith("/" + n) for n in nom): q["fuente"] = "Documentos/" + nuevo
    p["fuente"] = "Documentos/" + nuevo; cambio = True
    print("Unidas", len(nom), "imágenes en", nuevo)
if cambio:
    # dos propuestas que ahora apuntan al mismo PDF son una sola: se queda la primera y se suman sus «menciona»
    vistos = {}; P2 = []
    for p in P:
        f = p.get("fuente", "")
        if p.get("campo") == "DOCUMENTO" and f in vistos:
            a = vistos[f]; m = [x.strip() for x in (a.get("menciona", "") + ";" + p.get("menciona", "")).replace(",", ";").split(";") if x.strip()]
            a["menciona"] = "; ".join(dict.fromkeys(m)); continue
        if p.get("campo") == "DOCUMENTO": vistos[f] = p
        P2.append(p)
    json.dump(P2, open("propuestas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(D, open("descargas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
