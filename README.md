<p align="center">
  <img src="icon.png" width="96" alt="Uzenix" />
</p>

<h1 align="center">Uzenix VSCode Theme</h1>

<p align="center">
  Tema oscuro para VS Code, Cursor, Windsurf, VSCodium y Zed: fondos negros y grises neutros, interfaz sobria y color solo donde está el código.
</p>

---

## Qué incluye

- **Tres temas de color a elegir** en *Preferences: Color Theme*:
  - **Uzenix Soft:** fondos negro y carbón sin tintes de color y colores de código suaves. La barra lateral, las pestañas y la barra de estado son grises, y el editor tiene el mismo fondo que la barra lateral.
  - **Uzenix Vivid:** la misma estructura con fondo gris piedra oscuro (`#1e1f21`) y colores de código mucho más intensos.
  - **Uzenix Black:** casi negro (`#0a0a0a`) en toda la interfaz, cursor verde y una paleta neón propia en tonos fríos: azul eléctrico, cian, menta, lima y rosa, con el naranja como único color cálido.
- **Colores de código suaves y con contraste alto.** Cada color significa lo mismo en todos los lenguajes.
- **Parámetros de Lua en toda la función.** El tema trae un pequeño analizador propio que colorea cada uso de un parámetro (`data`, `cb`…), no solo donde se declara. No necesita otra extensión.
- **CSS dentro de JavaScript/TypeScript.** El CSS de `styled.div`, `css`, `createGlobalStyle`, `keyframes`… se colorea igual que en un archivo `.css`, sin instalar nada más.
- **`true` / `false` en verde y rojo** en Lua, JavaScript, TypeScript, Python, SQL, JSON y más.
- **Iconos "Uzenix Icons".** Explorador, búsqueda y control de código fuente con iconos [Lucide](https://lucide.dev); el resto se queda como en VS Code.
- **Varios editores.** VS Code, VS Code Insiders, Cursor, Windsurf, VSCodium, Trae, Antigravity y Zed (ver [Instalación](#instalación)).
- **Fuentes (opcional, Windows).** El instalador pone **Nunito SemiBold** en la interfaz y **Geist Mono** en el editor.

---

## Instalación

Elige tu editor:

- [VS Code](#vs-code)
- [Cursor](#cursor)
- [Windsurf, VSCodium, Trae, Antigravity y otros basados en VS Code](#windsurf-vscodium-trae-antigravity-y-otros)
- [Zed](#zed)
- [Instalador automático para Windows (todos a la vez, con fuentes)](#instalador-automático-windows)

Descargas directas:

- Extensión para VS Code y derivados: [**uzenix-vscodetheme-1.6.0.vsix**](https://github.com/paabloosaancheez/uzenix-vscodetheme/raw/main/uzenix-vscodetheme-1.6.0.vsix)
- Tema para Zed: [**uzenix.json**](https://github.com/paabloosaancheez/uzenix-vscodetheme/raw/main/zed/themes/uzenix.json)

### VS Code

1. Descarga [`uzenix-vscodetheme-1.6.0.vsix`](https://github.com/paabloosaancheez/uzenix-vscodetheme/raw/main/uzenix-vscodetheme-1.6.0.vsix).
2. En VS Code pulsa `Ctrl+Shift+P` (`Cmd+Shift+P` en Mac), escribe **Extensions: Install from VSIX…** y elige el archivo descargado.
3. Pulsa `Ctrl+K` y luego `Ctrl+T` (`Cmd+K Cmd+T` en Mac) y elige **Uzenix Soft**, **Uzenix Vivid** o **Uzenix Black**.
4. Opcional: `Ctrl+Shift+P` → **Preferences: Product Icon Theme** → **Uzenix Icons**.

Desde la terminal, en la carpeta donde descargaste el archivo:

```powershell
code --install-extension uzenix-vscodetheme-1.6.0.vsix
```

### Cursor

Cursor usa el mismo archivo que VS Code.

1. Descarga [`uzenix-vscodetheme-1.6.0.vsix`](https://github.com/paabloosaancheez/uzenix-vscodetheme/raw/main/uzenix-vscodetheme-1.6.0.vsix).
2. En Cursor pulsa `Ctrl+Shift+P` (`Cmd+Shift+P` en Mac), escribe **Extensions: Install from VSIX…** y elige el archivo. También puedes arrastrar el archivo al panel de extensiones.
3. Pulsa `Ctrl+K` y luego `Ctrl+T` (`Cmd+K Cmd+T` en Mac) y elige **Uzenix Soft**, **Uzenix Vivid** o **Uzenix Black**.
4. Opcional: `Ctrl+Shift+P` → **Preferences: Product Icon Theme** → **Uzenix Icons**.

Desde la terminal:

```powershell
cursor --install-extension uzenix-vscodetheme-1.6.0.vsix
```

### Windsurf, VSCodium, Trae, Antigravity y otros

Todos los editores basados en VS Code usan el mismo `.vsix`: instálalo con **Extensions: Install from VSIX…** igual que en [VS Code](#vs-code), o desde la terminal:

```powershell
windsurf --install-extension uzenix-vscodetheme-1.6.0.vsix   # Windsurf
codium --install-extension uzenix-vscodetheme-1.6.0.vsix     # VSCodium
```

### Zed

1. Descarga [`uzenix.json`](https://github.com/paabloosaancheez/uzenix-vscodetheme/raw/main/zed/themes/uzenix.json).
2. Muévelo a la carpeta de temas de Zed (créala si no existe):
   - **Windows:** pulsa `Win+R`, escribe `%APPDATA%\Zed\themes` y pulsa Enter.
   - **macOS y Linux:** `~/.config/zed/themes/`
3. En Zed pulsa `Ctrl+K` y luego `Ctrl+T` (`Cmd+K Cmd+T` en Mac), escribe **Uzenix** y elige **Uzenix Soft**, **Uzenix Vivid** o **Uzenix Black**. Si no aparece, reinicia Zed.

O con un solo comando:

```powershell
# Windows (PowerShell)
New-Item -ItemType Directory -Force "$env:APPDATA\Zed\themes" | Out-Null; Invoke-WebRequest https://raw.githubusercontent.com/paabloosaancheez/uzenix-vscodetheme/main/zed/themes/uzenix.json -OutFile "$env:APPDATA\Zed\themes\uzenix.json"
```

```bash
# macOS y Linux
mkdir -p ~/.config/zed/themes && curl -fsSL -o ~/.config/zed/themes/uzenix.json https://raw.githubusercontent.com/paabloosaancheez/uzenix-vscodetheme/main/zed/themes/uzenix.json
```

Opcional: para tener las mismas fuentes, abre los ajustes de Zed (`Ctrl+,` / `Cmd+,`) y añade (necesitas tener instaladas [Nunito](https://fonts.google.com/specimen/Nunito) y [Geist Mono](https://fonts.google.com/specimen/Geist+Mono)):

```json
"ui_font_family": "Nunito",
"ui_font_weight": 600,
"buffer_font_family": "Geist Mono",
```

### Instalador automático (Windows)

Instala el tema y los iconos en todos los editores compatibles que tengas (VS Code, VS Code Insiders, Cursor, Windsurf, VSCodium, Trae, Antigravity y Zed), instala las fuentes Nunito y Geist Mono, y pone Nunito SemiBold en la interfaz.

1. Descarga el repositorio: **Code → Download ZIP** y descomprímelo, o clónalo:

   ```powershell
   git clone https://github.com/paabloosaancheez/uzenix-vscodetheme.git
   cd uzenix-vscodetheme
   ```

2. Cierra los editores y ejecuta:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\install.ps1
   ```

3. Abre el editor. **Uzenix Soft**, **Uzenix Icons** y Geist Mono ya estarán seleccionados.

En Zed, Nunito y Geist Mono se ponen con sus propios ajustes, sin tocar el programa. En VS Code y sus derivados, cada actualización del editor quita la fuente de la interfaz: vuelve a ejecutar `install.ps1` para recuperarla. Se puede ejecutar varias veces sin problema.

> VS Code puede avisar de que la instalación "parece estar dañada". Es normal al cambiar la fuente de la interfaz y puedes ignorarlo. Si no quieres tocar la interfaz, instala solo el `.vsix` como se explica arriba.

---

## Editores compatibles

| Editor | Tema | Iconos Uzenix | Parámetros de Lua y CSS en JS | Nunito en la interfaz (instalador) |
|---|---|---|---|---|
| VS Code / Insiders | ✓ | ✓ | ✓ | ✓ |
| Cursor, Windsurf, VSCodium, Trae, Antigravity | ✓ | ✓ | ✓ | ✓ |
| Zed | ✓ (Soft, Vivid y Black) | — | lo resuelve Zed con su propio resaltado | ✓ (ajuste nativo de Zed) |

Zed usa su propio sistema de colores, así que el tema se genera a partir de los de VS Code (`npm run build`). Hay dos diferencias: `true` y `false` comparten color, y todos los operadores salen en gris como `=` y `==`, porque Zed no los distingue.

---

## Capturas: Uzenix Soft

### JSX (React)
![JSX](images/jsx.png)

### TypeScript
![TypeScript](images/typescript.png)

### Lua
![Lua](images/lua.png)

### Java
![Java](images/java.png)

### Python
![Python](images/python.png)

### C#
![C#](images/csharp.png)

### PHP
![PHP](images/php.png)

### C++
![C++](images/cpp.png)

### HTML
![HTML](images/html.png)

### CSS
![CSS](images/css.png)

### CSS dentro de JSX (styled-components)
![CSS en JSX](images/styled.png)

### SQL
![SQL](images/sql.png)

### JSON
![JSON](images/json.png)


## Capturas: Uzenix Vivid

### JSX (React)
![JSX · Vivid](images/vivid/jsx.png)

### TypeScript
![TypeScript · Vivid](images/vivid/typescript.png)

### Lua
![Lua · Vivid](images/vivid/lua.png)

### Java
![Java · Vivid](images/vivid/java.png)

### Python
![Python · Vivid](images/vivid/python.png)

### C#
![C# · Vivid](images/vivid/csharp.png)

### PHP
![PHP · Vivid](images/vivid/php.png)

### C++
![C++ · Vivid](images/vivid/cpp.png)

### HTML
![HTML · Vivid](images/vivid/html.png)

### CSS
![CSS · Vivid](images/vivid/css.png)

### CSS dentro de JSX (styled-components)
![CSS en JSX · Vivid](images/vivid/styled.png)

### SQL
![SQL · Vivid](images/vivid/sql.png)

### JSON
![JSON · Vivid](images/vivid/json.png)


---

## Capturas: Uzenix Black

### JSX (React)
![JSX (React) · Black](images/black/jsx.png)

### TypeScript
![TypeScript · Black](images/black/typescript.png)

### Lua
![Lua · Black](images/black/lua.png)

### Java
![Java · Black](images/black/java.png)

### Python
![Python · Black](images/black/python.png)

### C#
![C# · Black](images/black/csharp.png)

### PHP
![PHP · Black](images/black/php.png)

### C++
![C++ · Black](images/black/cpp.png)

### HTML
![HTML · Black](images/black/html.png)

### CSS
![CSS · Black](images/black/css.png)

### CSS dentro de JSX (styled-components)
![CSS dentro de JSX (styled-components) · Black](images/black/styled.png)

### SQL
![SQL · Black](images/black/sql.png)

### JSON
![JSON · Black](images/black/json.png)

---

## Paleta

### Código: Uzenix Soft

| Color | Hex | Se usa en |
| --- | --- | --- |
| Rosa | `#fc8f9c` | Palabras clave, operadores, etiquetas HTML |
| Verde azulado | `#55b6b3` | Funciones, métodos, clases, tipos |
| Melocotón | `#ffb988` | Strings |
| Aguamarina | `#6fdbe8` | Constantes, `nil` / `null`, `self` / `this` |
| Azul | `#82aaff` | Propiedades, claves de tablas, atributos HTML |
| Amarillo | `#ffd166` | Parámetros *(cursiva)* |
| Oliva | `#b0b655` | Números |
| Verde / rojo | `#55b66e` / `#b65555` | `true` / `false` |
| Azul pálido | `#b3d4fc` | Variables |
| Gris | `#b4b4b4` | `=`, `==`, corchetes y puntuación |
| Blanco | `#e6e6e6` | Propiedades CSS, claves JSON, texto HTML |
| Pizarra | `#7d8590` | Comentarios *(cursiva)* |

### Código: Uzenix Vivid

| Color | Hex | Se usa en |
| --- | --- | --- |
| Rosa fuerte | `#ff5f87` | Palabras clave, operadores, etiquetas HTML |
| Turquesa | `#4fe0e6` | Funciones, métodos, clases, tipos |
| Naranja | `#ffa05c` | Strings |
| Azul cielo | `#7cc7ff` | Constantes, `nil` / `null`, `self` / `this` |
| Azul | `#6fa8ff` | Propiedades, claves de tablas, atributos HTML |
| Dorado | `#ffcc4d` | Parámetros *(cursiva)*, selectores CSS |
| Lima | `#c6e94b` | Números |
| Verde / rojo | `#4ade80` / `#f25555` | `true` / `false` |
| Blanco suave | `#e4e6ea` | Variables |
| Gris | `#b4b4b4` | `=`, `==`, corchetes y puntuación |
| Blanco | `#e6e6e6` | Propiedades CSS, claves JSON, texto HTML |
| Gris neutro | `#6f737a` | Comentarios *(cursiva)* |

### Interfaz

| Soft | Vivid | Se usa en |
| --- | --- | --- |
| `#0f0f0f` | `#1e1f21` | Todo VS Code: editor, barra lateral, pestañas, panel, terminal, barras de título, actividad y estado |
| `#131313` | `#232426` | Bordes |
| `#151515` | `#242527` | Menús, paleta de comandos y ventanas emergentes |
| `#161616` | `#232426` | Línea actual |
| `#b8b8b8` | `#c8c9cc` | Acento de la interfaz: cursor, foco, pestaña activa |

En Uzenix Soft, los colores del código se mezclan un poco con el fondo (como si estuvieran al 88 % de opacidad) para que no deslumbren sobre el negro. Uzenix Vivid los usa al 100 %.

---

## Ajustes recomendados

```jsonc
{
  "editor.fontFamily": "'Geist Mono', Consolas, monospace",
  "editor.semanticHighlighting.enabled": true,
  "editor.bracketPairColorization.enabled": true,
  "editor.cursorBlinking": "smooth"
}
```

## Modificar los colores

`themes/uzenix-soft.json`, `themes/uzenix-vivid.json` y el tema de Zed (`zed/themes/uzenix.json`) se generan a partir de la paleta de `scripts/build.js`. Para cambiar un color en los dos temas, edita la paleta y ejecuta:

```powershell
npm run build
npm run package
```

`npm run build` comprueba el contraste de cada color y avisa si hay colores mal escritos o reglas repetidas. `npm run package` crea el `.vsix`.

## Licencia

[MIT](LICENSE). Los iconos son de [Lucide](https://lucide.dev) con licencia ISC (`icons/LICENSE-lucide.txt`). Nunito y Geist Mono se descargan de Google Fonts con licencia SIL Open Font License; no se incluyen en este repositorio.
