# Usar la IA de análisis desde tu ordenador (Mac o Windows)

Con esto, cualquier familiar puede lanzar la IA de análisis con su propia cuenta de Claude. La IA lee y escribe en la carpeta de Drive, y todo lo que encuentra va a **Revisar** en la web para que la familia lo acepte o lo rechace. No cambia el árbol por su cuenta.

Necesitas: una cuenta de Claude de pago (Pro o superior), y que la carpeta «Arbol familiar» esté sincronizada en tu ordenador. Cada análisis gasta parte del plan de quien lo lanza y dura entre 10 y 25 minutos. **Probado solo en Mac; en Windows puede haber que ajustar algo.**

## Paso 1. Que la carpeta esté en tu ordenador
1. Instala **Google Drive para escritorio** (drive.google.com/drive/download) e inicia sesión con la cuenta con la que se compartió la carpeta.
2. Si la carpeta te la compartieron, aparece en Drive web en «Compartido conmigo». Ábrela, pulsa el nombre → **Organizar → Añadir acceso directo → Mi unidad**.
3. En tu ordenador, haz clic derecho sobre la carpeta «Arbol familiar» → **Drive → Disponible sin conexión**. Espera a que termine de descargar.

## Paso 2. Instalar Claude Code
Sigue la guía oficial de instalación (busca «Claude Code install» en docs.claude.com) y, cuando termines, abre una terminal y escribe `claude`. La primera vez te pide iniciar sesión con tu cuenta de Claude. Comprueba que funciona y sal con `/exit`.

## Paso 3. Instalar uv (un solo comando; instala Python y lo que haga falta solo)
- **Mac:** en la terminal, `curl -LsSf https://astral.sh/uv/install.sh | sh`
- **Windows:** en PowerShell, `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"`
Cierra la terminal y abre una nueva. (Si algo cambia, la guía oficial está en docs.astral.sh/uv.)

## Paso 4. Bajar los ficheros
Crea una carpeta (por ejemplo `ArbolFamiliar`) y guarda en ella estos tres ficheros (clic derecho → Guardar enlace como):
- https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/arbol.py
- https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/comprobar.py
- https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/recortar.py

## Paso 5. Enlazar la carpeta (una sola vez)
En una terminal, dentro de esa carpeta: `uv run arbol.py config`
Busca sola la carpeta de Drive. Si no la encuentra, te deja elegirla. Tiene que contener el fichero `arbol.ged`.

## Paso 6. Lanzar la IA de análisis
`uv run arbol.py analizar`
- Verás pasos en pantalla; la IA tarda un rato. No cierres la ventana ni apagues el ordenador hasta que ponga «Análisis terminado».
- Cuando termine, abre la web y mira **Revisar**: allí están las propuestas, indicios y fuentes nuevos.
- Solo puede haber **un análisis a la vez**. Si alguien más lo está haciendo, te lo dice y no empieza.
- Para transcribir solo un documento: `uv run arbol.py doc NOMBRE-DEL-ARCHIVO.jpg`

## Paso 7 (opcional, solo Mac). Lanzarla desde los botones de la web
1. Guarda también este fichero en la misma carpeta: https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/instalar-mac.sh
2. En la terminal, dentro de la carpeta: `bash instalar-mac.sh`. Crea una pequeña aplicación «Arbol familiar» en tu carpeta Aplicaciones.
3. En la web, en **Más → Lanzar la IA de análisis en este ordenador** (o, en un documento sin leer, **Transcribirlo ahora en este ordenador**). El navegador pregunta si abrir «Arbol familiar»: acepta, y se abre la terminal con el análisis.
4. La primera vez, macOS puede pedir permiso a la aplicación para controlar Terminal: acepta.
En Windows este paso todavía no existe: usa el paso 6.

## Si algo falla
- «No encuentro el comando claude»: repite el paso 2 y abre una terminal nueva.
- «uv: command not found»: repite el paso 3 y abre una terminal nueva.
- «Esa carpeta no tiene arbol.ged»: la carpeta no se ha sincronizado todavía (paso 1.3).
- La IA no escribe nada: comprueba que sigues con sesión iniciada en Claude (`claude` en la terminal).
- Cualquier otro mensaje: copia el texto y mándaselo a quien administra la web.
