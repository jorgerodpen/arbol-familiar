# Usar la IA de análisis desde tu ordenador (Mac o Windows)

Con esto, cualquier familiar puede lanzar la IA de análisis con su propia cuenta de Claude, desde los botones de la web. La IA lee y escribe en la carpeta de Drive y todo lo que encuentra va a **Revisar** para que la familia lo acepte o lo rechace. No cambia el árbol por su cuenta.

Necesitas una cuenta de Claude de pago (Pro o superior). Cada análisis gasta parte del plan de quien lo lanza y dura entre 10 y 25 minutos. **Probado solo en Mac; el instalador de Windows no está probado.**

## Paso 1. Que la carpeta esté en tu ordenador
1. Instala **Google Drive para escritorio** (drive.google.com/drive/download) e inicia sesión con la cuenta con la que se compartió la carpeta.
2. En Drive web, «Compartido conmigo» → abre «Arbol familiar» → pulsa el nombre → **Organizar → Añadir acceso directo → Mi unidad**.
3. En tu ordenador, clic derecho sobre la carpeta «Arbol familiar» → **Drive → Disponible sin conexión**. Espera a que termine de descargar.

## Paso 2. Instalar Claude Code e iniciar sesión
Sigue la guía oficial (busca «Claude Code install» en docs.claude.com). Después abre una terminal, escribe `claude` e inicia sesión con tu cuenta. Sal con `/exit`.

## Paso 3. Pegar un comando
- **Mac** (terminal):
  `curl -fsSL https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/instalar.sh | bash`
- **Windows** (PowerShell):
  `irm https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/instalar.ps1 | iex`

Instala lo que falta (uv, que trae Python), baja los ficheros, prepara el enlace con la web y busca la carpeta de Drive (si no la encuentra, te deja elegirla).

## Usarla
En la web: **Más → Lanzar la IA de análisis en este ordenador** (o, en un documento sin leer, **Transcribirlo ahora en este ordenador**). El navegador pregunta si abrir «Arbol familiar»: acepta. En Mac, la primera vez puede pedir permiso para controlar Terminal: acepta.
- No cierres la ventana ni apagues el ordenador hasta que ponga «Análisis terminado».
- Solo puede haber **un análisis a la vez**; si hay otro en curso, la web lo avisa.
- Se actualiza sola: no hay que reinstalar nada.
- Sin la web: `uv run ~/.arbol-familiar-ia/arbol.py analizar`

## Si algo falla
- «Falta Claude Code»: repite el paso 2 y abre una terminal nueva.
- «Esa carpeta no tiene arbol.ged»: la carpeta no se ha sincronizado todavía (paso 1.3).
- La IA no escribe nada: comprueba que sigues con sesión iniciada (`claude`).
- Cualquier otro mensaje: cópialo y mándaselo a quien administra la web.
