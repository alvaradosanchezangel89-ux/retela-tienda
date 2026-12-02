# RE:TELA — tienda demo de upcycling textil

## Cómo abrir
1. Descomprime `retela_tienda.zip`.
2. Abre Visual Studio Code.
3. Ve a **File > Open Folder...** y selecciona la carpeta `retela_tienda`.
4. Abre `index.html` y usa **Open with Live Server** (si tienes instalada la extensión Live Server). También puedes abrir `index.html` directamente en tu navegador.

## Archivos
- `index.html`: estructura de la tienda.
- `styles.css`: diseño, colores y adaptación a celular.
- `script.js`: catálogo, filtros y carrito.

## Antes de publicar
- Cambia el nombre RE:T​​ELA si tu equipo tiene otro nombre.
- Reemplaza las fotos de muestra por fotografías reales de sus prendas.
- Cambia nombres, descripciones y precios de ejemplo en `script.js`.
- El botón de finalizar pedido abre WhatsApp con el pedido preparado. Configura el número de tu emprendimiento reemplazando `https://wa.me/` por `https://wa.me/52TUNUMERO` (solo dígitos, con clave de país).

## Publicar en GitHub Pages
1. Entra a https://github.com e inicia sesión.
2. Pulsa **New repository**. Ponle un nombre, por ejemplo `retela-tienda`, y elige **Public**.
3. Crea el repositorio.
4. En VS Code abre la terminal: **Terminal > New Terminal**.
5. Ejecuta estos comandos, uno por uno (sustituye TU-USUARIO por tu usuario de GitHub):

```bash
git init
git add .
git commit -m "Primera versión de RE:T​​ELA"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/retela-tienda.git
git push -u origin main
```

6. En GitHub abre tu repositorio: **Settings > Pages**.
7. En **Build and deployment**, elige **Deploy from a branch**.
8. En Branch selecciona `main` y carpeta `/ (root)`. Pulsa **Save**.
9. Espera un momento y GitHub te mostrará el enlace público de tu web en esa misma sección.

### Si Git te pide identificarte
Inicia sesión en GitHub cuando VS Code o el navegador lo solicite. Si `git` no se reconoce en la terminal, instala Git desde https://git-scm.com/downloads y reinicia VS Code.

**Nota:** es una maqueta escolar/front-end: el carrito funciona en el navegador, pero no procesa pagos ni descuenta inventario. Los precios y productos son ejemplos.
