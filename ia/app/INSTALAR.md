# Usar la IA de análisis desde tu ordenador (Mac o Windows)

Con esto, cualquier familiar puede lanzar la IA de análisis con su propia cuenta de Claude, desde los botones de la web. La IA lee y escribe en la carpeta de Drive y todo lo que encuentra va a **Revisar** para que la familia lo acepte o lo rechace. No cambia el árbol por su cuenta.

Necesitas una cuenta de Claude de pago (Pro o superior). Cada análisis gasta parte del plan de quien lo lanza y dura entre 10 y 25 minutos. **Probado solo en Mac; el instalador de Windows no está probado.**

## Paso 1. Que la carpeta esté en tu ordenador
1. Instala **Google Drive para escritorio** (drive.google.com/drive/download) e inicia sesión con la cuenta con la que se compartió la carpeta.
2. En Drive web, «Compartido conmigo» → abre «Arbol familiar» → pulsa el nombre → **Organizar → Añadir acceso directo → Mi unidad**.
3. En tu ordenador, clic derecho sobre la carpeta «Arbol familiar» → **Drive → Disponible sin conexión**. Espera a que termine de descargar.

## Paso 2. Descargar e abrir el instalador
En la web: **Más → Instalar la IA de análisis en mi ordenador**. Se descarga un fichero; ábrelo (Mac: clic derecho → Abrir; Windows: doble clic). Instala Claude Code si falta, te pide iniciar sesión con tu cuenta de Claude (al terminar escribe `/exit`), prepara el enlace con la web y busca la carpeta de Drive (si no la encuentra, te deja elegirla).

(Sin web: Mac `curl -fsSL https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/instalar.sh | bash`; Windows, en PowerShell: `irm https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/instalar.ps1 | iex`)

## Usarla
En la web: **Más → Lanzar la IA de análisis en este ordenador** (o, en un documento sin leer, **Transcribirlo ahora en este ordenador**). El navegador pregunta si abrir «Arbol familiar»: acepta. En Mac, la primera vez puede pedir permiso para controlar Terminal: acepta.
- No cierres la ventana ni apagues el ordenador hasta que ponga «Análisis terminado».
- **Más → Buscar documentos en línea con Chrome** abre una sesión interactiva (dura cerca de una hora): la IA busca documentos oficiales en archivos y prensa, te pregunta lo que necesite y **no inicia sesión por ti**. Necesitas **Chrome con la extensión de Claude** instalada, y estar delante para aceptar permisos. Lo que descargue queda como propuesta en **Revisar**.
- Solo puede haber **un análisis a la vez**; si hay otro en curso, la web lo avisa.
- Se actualiza sola: no hay que reinstalar nada.
- Sin la web: `uv run ~/.arbol-familiar-ia/arbol.py analizar`

## Si algo falla
- «Esa carpeta no tiene arbol.ged»: la carpeta no se ha sincronizado todavía (paso 1.3).
- La IA no escribe nada: comprueba que sigues con sesión iniciada (`claude`).
- Cualquier otro mensaje: cópialo y mándaselo a quien administra la web.
