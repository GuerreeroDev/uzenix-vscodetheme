# Uzenix installer (Windows)
#  1. Installs the Uzenix theme VSIX and selects it.
#  2. Installs Nunito (UI) and Geist Mono (code) for the current user, from the official Google Fonts repo,
#     and sets Geist Mono as the editor font.
#  3. Applies Nunito SemiBold to the VS Code interface (editor and terminal keep their monospace font)
#     by adding extras/nunito-ui.css to VS Code's workbench.html and updating its checksum,
#     so VS Code does not report a "corrupt installation".
# Safe to run again: every step is idempotent and backups are written next to each changed file.
# Run again after each VS Code update (updates replace workbench.html).

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot

function Write-Step([string]$m) { Write-Host ""; Write-Host "==> $m" -ForegroundColor Cyan }
function Write-Ok([string]$m) { Write-Host "    OK  $m" -ForegroundColor Green }
function Write-Note([string]$m) { Write-Host "    --  $m" -ForegroundColor Gray }

# ---------------------------------------------------------------- locate VS Code (Stable and/or Insiders)
Write-Step 'Buscando VS Code'
$editions = @(
  @{ Name = 'VS Code'; Dir = 'Microsoft VS Code'; Cli = 'code.cmd'; Settings = 'Code' },
  @{ Name = 'VS Code Insiders'; Dir = 'Microsoft VS Code Insiders'; Cli = 'code-insiders.cmd'; Settings = 'Code - Insiders' }
)
$found = @()
foreach ($e in $editions) {
  $dirs = @()
  $onPath = Get-Command $e.Cli -ErrorAction SilentlyContinue
  if ($onPath) { $dirs += (Split-Path (Split-Path $onPath.Source)) }
  $dirs += (Join-Path $env:LOCALAPPDATA ('Programs\' + $e.Dir))
  $dirs += (Join-Path $env:ProgramFiles $e.Dir)
  $dir = $dirs | Where-Object { $_ -and (Test-Path (Join-Path $_ ('bin\' + $e.Cli))) } | Select-Object -First 1
  if ($dir) {
    $e.InstallDir = $dir
    $e.CodeCmd = Join-Path $dir ('bin\' + $e.Cli)
    $found += $e
    Write-Ok "$($e.Name): $dir"
  }
}
if ($found.Count -eq 0) { throw 'No encuentro una instalacion de VS Code ni de VS Code Insiders.' }

# ---------------------------------------------------------------- theme
Write-Step 'Instalando el tema Uzenix'
$vsix = Get-ChildItem -Path $root -Filter 'uzenix-vscodetheme-*.vsix' | Sort-Object LastWriteTime -Descending | Select-Object -First 1
if (-not $vsix) { throw 'No encuentro el archivo uzenix-vscodetheme-*.vsix junto a este script.' }
foreach ($e in $found) {
  & $e.CodeCmd --install-extension $vsix.FullName --force | Out-Host
  Write-Ok "$($vsix.Name) en $($e.Name)"
}

# ---------------------------------------------------------------- fonts (Nunito for the UI, Geist Mono for code)
$userFonts = Join-Path $env:LOCALAPPDATA 'Microsoft\Windows\Fonts'
$regKey = 'HKCU:\Software\Microsoft\Windows NT\CurrentVersion\Fonts'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

function Install-UserFont([string]$fileName, [string]$regName, [string]$url) {
  $target = Join-Path $userFonts $fileName
  if (Test-Path $target) { Write-Note "Ya estaba instalada ($fileName)"; return $target }
  if (-not (Test-Path $userFonts)) { New-Item -ItemType Directory -Path $userFonts | Out-Null }
  Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $target
  if (-not (Test-Path $regKey)) { New-Item -Path $regKey | Out-Null }
  New-ItemProperty -Path $regKey -Name $regName -Value $target -PropertyType String -Force | Out-Null
  Write-Ok $target
  return $target
}

Write-Step 'Instalando las fuentes Nunito y Geist Mono'
$nunitoFile = Install-UserFont 'Nunito-Variable.ttf' 'Nunito (TrueType)' 'https://github.com/google/fonts/raw/main/ofl/nunito/Nunito%5Bwght%5D.ttf'
$geistFile = Install-UserFont 'GeistMono-Variable.ttf' 'Geist Mono (TrueType)' 'https://github.com/google/fonts/raw/main/ofl/geistmono/GeistMono%5Bwght%5D.ttf'
$geistItalicFile = Install-UserFont 'GeistMono-Italic-Variable.ttf' 'Geist Mono Italic (TrueType)' 'https://github.com/google/fonts/raw/main/ofl/geistmono/GeistMono-Italic%5Bwght%5D.ttf'

# ---------------------------------------------------------------- Nunito SemiBold in the VS Code UI
Write-Step 'Aplicando Nunito SemiBold a la interfaz de VS Code'
$cssPath = Join-Path $root 'extras\nunito-ui.css'
$css = [IO.File]::ReadAllText($cssPath)
$startTag = '<!-- uzenix-ui-font:start -->'
$endTag = '<!-- uzenix-ui-font:end -->'
$block = $startTag + "<style>`n" + $css + "`n</style>" + $endTag
$utf8 = New-Object Text.UTF8Encoding $false

foreach ($e in $found) {
$installDir = $e.InstallDir
Write-Note $e.Name
$searchRoots = @(Join-Path $installDir 'resources\app\out\vs\code') + @(Get-ChildItem -Path $installDir -Directory -ErrorAction SilentlyContinue | ForEach-Object { Join-Path $_.FullName 'resources\app\out\vs\code' } | Where-Object { Test-Path $_ })
$htmls = @(Get-ChildItem -Path ($searchRoots | Where-Object { Test-Path $_ }) -Recurse -Filter 'workbench.html' -ErrorAction SilentlyContinue |
  Where-Object { $_.FullName -match '\\resources\\app\\out\\vs\\code\\electron-[^\\]+\\workbench\\workbench\.html$' })
if ($htmls.Count -eq 0) { throw 'No encuentro workbench.html dentro de la instalacion de VS Code.' }

try {
  foreach ($h in $htmls) {
    $file = $h.FullName
    if (-not (Test-Path "$file.uzenix.bak")) { Copy-Item $file "$file.uzenix.bak" }
    Copy-Item -Force $nunitoFile (Join-Path (Split-Path $file) 'uzenix-nunito.ttf')
    Copy-Item -Force $geistFile (Join-Path (Split-Path $file) 'uzenix-geist-mono.ttf')
    Copy-Item -Force $geistItalicFile (Join-Path (Split-Path $file) 'uzenix-geist-mono-italic.ttf')
    $txt = [IO.File]::ReadAllText($file)
    $txt = [regex]::Replace($txt, '(?s)' + [regex]::Escape($startTag) + '.*?' + [regex]::Escape($endTag) + '\r?\n?', '')
    if ($txt -notmatch '</head>') { throw "workbench.html sin </head>: $file" }
    if ($txt -match "style-src[^;]*'unsafe-inline'") { } else { Write-Note 'Aviso: la CSP de VS Code no declara unsafe-inline para estilos; puede que el estilo se ignore.' }
    $txt = $txt.Replace('</head>', $block + "`n</head>")
    [IO.File]::WriteAllText($file, $txt, $utf8)
    Write-Ok $file

    # keep VS Code's integrity check happy
    $cut = $file.LastIndexOf('\out\vs\')
    $appDir = $file.Substring(0, $cut)
    $rel = $file.Substring($cut + 5).Replace('\', '/')
    $product = Join-Path $appDir 'product.json'
    if (Test-Path $product) {
      $sha = [Security.Cryptography.SHA256]::Create().ComputeHash([IO.File]::ReadAllBytes($file))
      $hash = [Convert]::ToBase64String($sha).TrimEnd('=')
      $pj = [IO.File]::ReadAllText($product)
      $pattern = '("' + [regex]::Escape($rel) + '"\s*:\s*")[^"]*(")'
      if ([regex]::IsMatch($pj, $pattern)) {
        if (-not (Test-Path "$product.uzenix.bak")) { Copy-Item $product "$product.uzenix.bak" }
        $pj = [regex]::Replace($pj, $pattern, ('${1}' + $hash + '${2}'))
        [IO.File]::WriteAllText($product, $pj, $utf8)
        Write-Ok "checksum actualizado ($rel)"
      } else {
        Write-Note "product.json no tiene checksum para $rel (no hace falta)"
      }
    }
  }
} catch [UnauthorizedAccessException] {
  throw 'Sin permiso para modificar VS Code. Ejecuta este script en una PowerShell como administrador.'
}

# ---------------------------------------------------------------- select the theme
Write-Step 'Seleccionando Uzenix, Uzenix Icons y Geist Mono'
$settings = Join-Path $env:APPDATA ($e.Settings + '\User\settings.json')
if (Test-Path $settings) {
  $s = [IO.File]::ReadAllText($settings)
  if (-not (Test-Path "$settings.uzenix.bak")) { Copy-Item $settings "$settings.uzenix.bak" }
  if ($s -match '"workbench\.colorTheme"\s*:\s*"[^"]*"') {
    $s = [regex]::Replace($s, '"workbench\.colorTheme"\s*:\s*"[^"]*"', '"workbench.colorTheme": "Uzenix"')
  } else {
    $s = ([regex]'\{').Replace($s, "{`n  `"workbench.colorTheme`": `"Uzenix`",", 1)
  }
  $font = "'Geist Mono', 'Lilex', Consolas, monospace"
  if ($s -match '"editor\.fontFamily"\s*:\s*"[^"]*"') {
    $s = [regex]::Replace($s, '"editor\.fontFamily"\s*:\s*"[^"]*"', ('"editor.fontFamily": "' + $font + '"'))
  } else {
    $s = ([regex]'\{').Replace($s, "{`n  `"editor.fontFamily`": `"$font`",", 1)
  }
  if ($s -match '"workbench\.productIconTheme"\s*:\s*"[^"]*"') {
    $s = [regex]::Replace($s, '"workbench\.productIconTheme"\s*:\s*"[^"]*"', '"workbench.productIconTheme": "uzenix-icons"')
  } else {
    $s = ([regex]'\{').Replace($s, "{`n  `"workbench.productIconTheme`": `"uzenix-icons`",", 1)
  }
  [IO.File]::WriteAllText($settings, $s, $utf8)
} else {
  New-Item -ItemType Directory -Force -Path (Split-Path $settings) | Out-Null
  [IO.File]::WriteAllText($settings, "{`n  `"workbench.colorTheme`": `"Uzenix`"`n}`n", $utf8)
}
Write-Ok $settings
}

Write-Host ""
Write-Host 'Listo. Cierra VS Code por completo y vuelve a abrirlo para ver la fuente Nunito en la interfaz.' -ForegroundColor Green
