#!/usr/bin/env python3
"""Une js/*.js en app.js (una sola petición en vez de 22) y pone en index.html la versión según el contenido. Se ejecuta solo al hacer commit."""
import hashlib, re, pathlib
R = pathlib.Path(__file__).parent
ORDEN = "base ayuda gedcom unir modelo carpeta drive ramas abanico pdf documentos lugares progreso revision render persona visor eventos desplegable arranque ejemplo inicio".split()
assert {f.stem for f in (R / "js").glob("*.js")} == set(ORDEN), "js/ y la lista ORDEN no coinciden"
app = "".join((R / "js" / f"{n}.js").read_text(encoding="utf-8") for n in ORDEN)
(R / "app.js").write_text(app, encoding="utf-8")
h = lambda t: hashlib.md5(t.encode()).hexdigest()[:8]
i = (R / "index.html").read_text(encoding="utf-8")
i = re.sub(r'(<script src="js/[a-z]+\.js\?v=[^"]*"></script>\n)+', '<script src="app.js?v=' + h(app) + '"></script>\n', i)
i = re.sub(r'app\.js\?v=\w+', 'app.js?v=' + h(app), i)
i = re.sub(r'colores\.css\?v=\w+', 'colores.css?v=' + h((R / "css/colores.css").read_text(encoding="utf-8")), i)
i = re.sub(r'estilos\.css\?v=\w+', 'estilos.css?v=' + h((R / "css/estilos.css").read_text(encoding="utf-8")), i)
(R / "index.html").write_text(i, encoding="utf-8")
