<p align="center">
  <img src="icon.png" width="96" alt="Uzenix" />
</p>

<h1 align="center">Uzenix VSCode Theme</h1>

<p align="center">
  Tema oscuro para VS Code, Cursor, Windsurf, VSCodium y Zed: fondos negros y grises neutros, interfaz sobria y color solo donde está el código.
</p>

---

## Qué incluye

- **Dos temas de color a elegir** en *Preferences: Color Theme*:
  - **Uzenix Soft:** fondos negro y carbón sin tintes de color y colores de código suaves. La barra lateral, las pestañas y la barra de estado son grises, y el editor tiene el mismo fondo que la barra lateral.
  - **Uzenix Vivid:** la misma estructura con fondo gris piedra oscuro (`#1e1f21`) y colores de código mucho más intensos.
- **Colores de código suaves y con contraste alto.** Cada color significa lo mismo en todos los lenguajes.
- **Parámetros de Lua en toda la función.** El tema trae un pequeño analizador propio que colorea cada uso de un parámetro (`data`, `cb`…), no solo donde se declara. No necesita otra extensión.
- **CSS dentro de JavaScript/TypeScript.** El CSS de `styled.div`, `css`, `createGlobalStyle`, `keyframes`… se colorea igual que en un archivo `.css`, sin instalar nada más.
- **`true` / `false` en verde y rojo** en Lua, JavaScript, TypeScript, Python, SQL, JSON y más.
- **Iconos "Uzenix Icons".** Explorador, búsqueda y control de código fuente con iconos [Lucide](https://lucide.dev); el resto se queda como en VS Code.
- **Varios editores.** VS Code, VS Code Insiders, Cursor, Windsurf, VSCodium, Trae, Antigravity y Zed (ver [Editores compatibles](#editores-compatibles)).
- **Fuentes (opcional, Windows).** El instalador pone **Nunito SemiBold** en la interfaz y **Geist Mono** en el editor.

---

## Instalación

### Opción 1: instalador completo (Windows, recomendado)

Instala el tema y los iconos, las fuentes Nunito y Geist Mono, y aplica Nunito a la interfaz en todos los editores compatibles que tengas instalados.

1. Descarga el repositorio: **Code → Download ZIP** y descomprímelo, o clónalo:

   ```powershell
   git clone https://github.com/paabloosaancheez/uzenix-vscodetheme.git
   cd uzenix-vscodetheme
   ```

2. Cierra los editores y ejecuta:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\install.ps1
   ```

3. Abre el editor. El tema **Uzenix Soft**, los iconos **Uzenix Icons** y Geist Mono ya estarán seleccionados.

Detecta y configura VS Code, VS Code Insiders, Cursor, Windsurf, VSCodium, Trae, Antigravity y Zed. En Zed copia el tema a `%APPDATA%\Zed\themes` y pone Nunito SemiBold y Geist Mono desde sus propios ajustes, sin tocar el programa. Después de cada actualización de VS Code (o de un editor basado en él), vuelve a ejecutar `install.ps1` para recuperar la fuente de la interfaz: la actualización deshace ese cambio. Se puede ejecutar varias veces sin problema.

> VS Code puede avisar de que la instalación "parece estar dañada". Es normal al cambiar la fuente de la interfaz y puedes ignorarlo. Si no quieres tocar la interfaz, usa la opción 2.

### Opción 2: solo el tema en VS Code, Cursor, Windsurf, VSCodium… (cualquier sistema)

1. Descarga [`uzenix-vscodetheme-1.5.0.vsix`](uzenix-vscodetheme-1.5.0.vsix) de este repositorio.
2. En el editor, abre la paleta de comandos (`Ctrl+Shift+P` / `Cmd+Shift+P`) y ejecuta **Extensions: Install from VSIX…**.
3. Elige el tema en **Preferences: Color Theme → Uzenix**.
4. Opcional: activa los iconos en **Preferences: Product Icon Theme → Uzenix Icons**.

O desde la terminal:

```powershell
code --install-extension uzenix-vscodetheme-1.5.0.vsix       # VS Code
cursor --install-extension uzenix-vscodetheme-1.5.0.vsix     # Cursor
windsurf --install-extension uzenix-vscodetheme-1.5.0.vsix   # Windsurf
codium --install-extension uzenix-vscodetheme-1.5.0.vsix     # VSCodium
```

### Opción 3: Zed (cualquier sistema)

1. Copia [`zed/themes/uzenix.json`](zed/themes/uzenix.json) a la carpeta de temas de Zed:
   - Windows: `%APPDATA%\Zed\themes\`
   - macOS y Linux: `~/.config/zed/themes/`
2. En Zed, abre el selector de temas (`Ctrl+K Ctrl+T` / `Cmd+K Cmd+T`) y elige **Uzenix Soft** o **Uzenix Vivid**.

También puedes cargar la carpeta [`zed/`](zed) como extensión con **zed: install dev extension**.

Opcional, en `settings.json` de Zed:

```json
{
  "theme": "Uzenix Soft",
  "ui_font_family": "Nunito",
  "ui_font_weight": 600,
  "buffer_font_family": "Geist Mono"
}
```

---

## Editores compatibles

| Editor | Tema | Iconos Uzenix | Parámetros de Lua y CSS en JS | Nunito en la interfaz (instalador) |
|---|---|---|---|---|
| VS Code / Insiders | ✓ | ✓ | ✓ | ✓ |
| Cursor, Windsurf, VSCodium, Trae, Antigravity | ✓ | ✓ | ✓ | ✓ |
| Zed | ✓ (Soft y Vivid) | — | lo resuelve Zed con su propio resaltado | ✓ (ajuste nativo de Zed) |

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
