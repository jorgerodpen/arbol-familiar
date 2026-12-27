# Hacer la pasada de la IA desde tu ordenador (Mac o Windows)

Con esto, cualquier familiar puede lanzar la pasada con su propia cuenta de Claude. La IA lee y escribe en la carpeta de Drive, y todo lo que encuentra va a **Revisar** en la web para que la familia lo acepte o lo rechace. No cambia el árbol por su cuenta.

Necesitas: una cuenta de Claude de pago (Pro o superior), y que la carpeta «Arbol familiar» esté sincronizada en tu ordenador. Una pasada gasta parte del plan de quien la lanza y dura entre 10 y 25 minutos. **Probado solo en Mac; en Windows puede haber que ajustar algo.**

## Paso 1. Que la carpeta esté en tu ordenador
1. Instala **Google Drive para escritorio** (drive.google.com/drive/download) e inicia sesión con la cuenta con la que se compartió la carpeta.
2. Si la carpeta te la compartieron, aparece en Drive web en «Compartido conmigo». Ábrela, pulsa el nombre → **Organizar → Añadir acceso directo → Mi unidad**.
3. En tu ordenador, haz clic derecho sobre la carpeta «Arbol familiar» → **Drive → Disponible sin conexión**. Espera a que termine de descargar (puede tardar si hay muchos documentos).

## Paso 2. Instalar Claude Code
Sigue la guía oficial de instalación (busca «Claude Code install» en docs.claude.com) y, cuando termines, abre una terminal y escribe `claude`. La primera vez te pide iniciar sesión con tu cuenta de Claude. Comprueba que funciona y sal con `/exit`.

## Paso 3. Instalar Python y una librería
1. Instala **Python 3.10 o más nuevo** desde python.org. En Windows, marca la casilla **«Add Python to PATH»** durante la instalación.
2. En una terminal: `pip install pymupdf`

## Paso 4. Bajar los ficheros de la pasada
Crea una carpeta (por ejemplo `ArbolFamiliar`) y guarda en ella estos tres ficheros (clic derecho → Guardar enlace como):
- https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/arbol.py
- https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/comprobar.py
- https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/recortar.py

## Paso 5. Enlazar la carpeta (una sola vez)
En una terminal, dentro de esa carpeta: `python arbol.py config` (en Mac: `python3 arbol.py config`).
Busca sola la carpeta de Drive. Si no la encuentra, te deja elegirla. Tiene que contener el fichero `arbol.ged`.

## Paso 6. Hacer la pasada
`python arbol.py pasada` (en Mac: `python3 arbol.py pasada`).
- Verás pasos en pantalla; la IA tarda un rato. No cierres la ventana ni apagues el ordenador hasta que ponga «Pasada terminada».
- Cuando termine, abre la web y mira **Revisar**: allí están las propuestas, indicios y fuentes nuevos.
- Solo puede haber **una pasada a la vez**. Si alguien más la está haciendo, te lo dice y no empieza.
- Para transcribir solo un documento: `python arbol.py doc NOMBRE-DEL-ARCHIVO.jpg`

## Paso 7 (opcional, solo Mac). Lanzarla desde los botones de la web
1. Guarda también este fichero en la misma carpeta: https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/instalar-mac.sh
2. En la terminal, dentro de la carpeta: `bash instalar-mac.sh`. Crea una pequeña aplicación «Arbol familiar» en tu carpeta Aplicaciones.
3. En la web, en **Más → Hacer la pasada en este ordenador** (o, en un documento sin leer, **Transcribirlo ahora en este ordenador**). El navegador pregunta si abrir «Arbol familiar»: acepta, y se abre la terminal con la pasada.
4. La primera vez, macOS puede pedir permiso a la aplicación para controlar Terminal: acepta.
En Windows este paso todavía no existe: usa el paso 6.

## Si algo falla
- «No encuentro el comando claude»: repite el paso 2 y abre una terminal nueva.
- «Esa carpeta no tiene arbol.ged»: la carpeta no se ha sincronizado todavía (paso 1.3).
- La IA no escribe nada: comprueba que sigues con sesión iniciada en Claude (`claude` en la terminal).
- Cualquier otro mensaje: copia el texto y mándaselo a quien administra la web.
