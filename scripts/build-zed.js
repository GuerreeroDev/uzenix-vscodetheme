// Builds the Zed version of Uzenix (Soft + Vivid) from the generated VS Code themes.
// Usage: node scripts/build-zed.js   (run after `npm run build`)
// Output: zed/themes/uzenix.json (one theme family with both variants) + zed/extension.toml
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const pkg = require(path.join(root, "package.json"));
const variants = [
  { name: "Uzenix Soft", file: "themes/uzenix-soft.json" },
  { name: "Uzenix Vivid", file: "themes/uzenix-vivid.json" },
  { name: "Uzenix Black", file: "themes/uzenix-black.json" },
];

// ---------------------------------------------------------------- TextMate scope lookup
function resolver(theme) {
  const rules = [];
  for (const r of theme.tokenColors) {
    const scopes = Array.isArray(r.scope) ? r.scope : String(r.scope || "").split(",");
    for (const raw of scopes) {
      const sel = raw.trim();
      if (sel && !sel.includes(" ")) rules.push({ sel, s: r.settings });
    }
  }
  // most specific selector that is a dot-prefix of the scope wins (later rules win ties, like VS Code)
  return (scope) => {
    let best = null;
    for (const r of rules) {
      if (scope === r.sel || scope.startsWith(r.sel + ".")) {
        if (!best || r.sel.length >= best.sel.length) best = r;
      }
    }
    return best ? best.s : {};
  };
}

// ---------------------------------------------------------------- colour helpers
const hex8 = (c) => {
  if (!c) return null;
  c = c.toLowerCase();
  if (c.length === 4) c = "#" + [...c.slice(1)].map((x) => x + x).join("");
  return c.length === 7 ? c + "ff" : c;
};
const alpha = (c, a) => hex8(c).slice(0, 7) + Math.round(a * 255).toString(16).padStart(2, "0");

function build({ name, file }) {
  const t = JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
  const c = (k, fb) => hex8(t.colors[k] || fb);
  const at = resolver(t);
  const fg = c("editor.foreground");

  // Zed syntax capture -> representative TextMate scope in our theme
  const map = {
    attribute: "entity.other.attribute-name",
    boolean: "constant.language.boolean",
    comment: "comment.line",
    "comment.doc": "comment.block.documentation",
    constant: "variable.other.constant",
    constructor: "entity.name.function.constructor",
    embedded: "meta.embedded",
    enum: "entity.name.type.enum",
    function: "entity.name.function",
    keyword: "keyword.control",
    label: "entity.name.label",
    link_text: "string.other.link.title.markdown",
    link_uri: "markup.underline.link",
    number: "constant.numeric",
    operator: "keyword.operator.assignment", // = and == are grey in Uzenix; Zed has one capture for all operators
    preproc: "meta.preprocessor",
    property: "variable.other.property",
    punctuation: "punctuation",
    "punctuation.bracket": "punctuation.section.block",
    "punctuation.delimiter": "punctuation.separator.comma",
    "punctuation.list_marker": "punctuation.definition.list.begin.markdown",
    "punctuation.special": "punctuation.definition.template-expression.begin",
    string: "string.quoted.double",
    "string.escape": "constant.character.escape",
    "string.regex": "string.regexp",
    "string.special": "string.other",
    "string.special.symbol": "constant.other.symbol",
    tag: "entity.name.tag",
    "text.literal": "markup.inline.raw",
    title: "markup.heading",
    type: "entity.name.type",
    "type.builtin": "support.type.primitive",
    variable: "variable.other.readwrite",
    "variable.parameter": "variable.parameter",
    "variable.special": "variable.language.this",
    variant: "variable.other.enummember",
    namespace: "entity.name.namespace",
    selector: "entity.other.attribute-name.class.css",
    "property.css": "support.type.property-name.css",
  };
  const syntax = {};
  for (const [cap, scope] of Object.entries(map)) {
    const s = at(scope);
    const color = hex8(s.foreground) || fg;
    const style = {};
    style.color = color;
    const fs_ = s.fontStyle || "";
    if (fs_.includes("italic")) style.font_style = "italic";
    if (fs_.includes("bold")) style.font_weight = 700;
    syntax[cap] = style;
  }
  syntax.emphasis = { color: fg, font_style: "italic" };
  syntax["emphasis.strong"] = { color: fg, font_weight: 700 };
  syntax.primary = { color: fg };
  syntax.hint = { color: c("editorInlayHint.foreground") };
  syntax.predictive = { color: c("editorGhostText.foreground"), font_style: "italic" };

  const bg = c("editor.background");
  const surface = c("editorWidget.background");
  const border = c("panel.border");
  const accent = c("editorCursor.foreground");
  const sel = c("editor.selectionBackground");
  const err = c("editorError.foreground"), warn = c("editorWarning.foreground"), info = c("editorInfo.foreground");
  const add = c("gitDecoration.addedResourceForeground"), mod = c("gitDecoration.modifiedResourceForeground");
  const del = c("gitDecoration.deletedResourceForeground"), ren = c("gitDecoration.renamedResourceForeground");
  const conf = c("gitDecoration.conflictingResourceForeground");
  const status = (col) => ({ [col[0]]: col[1], [col[0] + ".background"]: alpha(col[1], 0.1), [col[0] + ".border"]: alpha(col[1], 0.4) });

  const style = {
    "background.appearance": "opaque",
    accents: [c("editorBracketHighlight.foreground1")],
    background: c("titleBar.activeBackground"),
    border,
    "border.variant": c("tab.border"),
    "border.focused": c("focusBorder"),
    "border.selected": alpha(accent, 0.5),
    "border.transparent": "#00000000",
    "border.disabled": border,
    "elevated_surface.background": surface,
    "surface.background": c("sideBar.background"),
    "drop_target.background": c("list.dropBackground"),
    "element.background": c("button.background"),
    "element.hover": c("list.hoverBackground"),
    "element.active": c("list.activeSelectionBackground"),
    "element.selected": c("list.activeSelectionBackground"),
    "element.disabled": c("button.background"),
    "ghost_element.background": "#00000000",
    "ghost_element.hover": c("list.hoverBackground"),
    "ghost_element.active": c("list.activeSelectionBackground"),
    "ghost_element.selected": c("list.inactiveSelectionBackground"),
    "ghost_element.disabled": "#00000000",
    text: c("foreground"),
    "text.muted": c("sideBar.foreground"),
    "text.placeholder": c("input.placeholderForeground"),
    "text.disabled": c("disabledForeground"),
    "text.accent": c("list.highlightForeground"),
    icon: c("icon.foreground"),
    "icon.muted": c("tab.inactiveForeground"),
    "icon.disabled": c("disabledForeground"),
    "icon.placeholder": c("tab.inactiveForeground"),
    "icon.accent": accent,
    "status_bar.background": c("statusBar.background"),
    "title_bar.background": c("titleBar.activeBackground"),
    "title_bar.inactive_background": c("titleBar.inactiveBackground"),
    "toolbar.background": bg,
    "tab_bar.background": c("editorGroupHeader.tabsBackground"),
    "tab.inactive_background": c("tab.inactiveBackground"),
    "tab.active_background": c("tab.activeBackground"),
    "search.match_background": c("editor.findMatchHighlightBackground"),
    "panel.background": c("panel.background"),
    "panel.focused_border": alpha(accent, 0.5),
    "panel.indent_guide": c("tree.indentGuidesStroke"),
    "panel.indent_guide_active": c("editorIndentGuide.activeBackground1"),
    "panel.indent_guide_hover": c("editorIndentGuide.activeBackground1"),
    "pane.focused_border": alpha(accent, 0.5),
    "pane_group.border": c("editorGroup.border"),
    "scrollbar.thumb.background": c("scrollbarSlider.background"),
    "scrollbar.thumb.hover_background": c("scrollbarSlider.hoverBackground"),
    "scrollbar.thumb.border": "#00000000",
    "scrollbar.track.background": "#00000000",
    "scrollbar.track.border": "#00000000",
    "editor.foreground": fg,
    "editor.background": bg,
    "editor.gutter.background": c("editorGutter.background"),
    "editor.subheader.background": surface,
    "editor.active_line.background": c("editor.lineHighlightBackground"),
    "editor.highlighted_line.background": c("editor.rangeHighlightBackground"),
    "editor.line_number": c("editorLineNumber.foreground"),
    "editor.active_line_number": c("editorLineNumber.activeForeground"),
    "editor.invisible": c("editorWhitespace.foreground"),
    "editor.wrap_guide": c("editorRuler.foreground"),
    "editor.active_wrap_guide": c("editorRuler.foreground"),
    "editor.indent_guide": c("editorIndentGuide.background1"),
    "editor.indent_guide_active": c("editorIndentGuide.activeBackground1"),
    "editor.document_highlight.read_background": c("editor.wordHighlightBackground"),
    "editor.document_highlight.write_background": c("editor.wordHighlightStrongBackground"),
    "editor.document_highlight.bracket_background": c("editorBracketMatch.background"),
    "link_text.hover": c("textLink.activeForeground"),
    "terminal.background": c("terminal.background"),
    "terminal.foreground": c("terminal.foreground"),
    "terminal.bright_foreground": c("terminal.ansiBrightWhite"),
    "terminal.dim_foreground": c("tab.inactiveForeground"),
    ...status(["error", err]), ...status(["warning", warn]), ...status(["info", info]),
    ...status(["hint", c("editorHint.foreground")]), ...status(["success", add]),
    ...status(["created", add]), ...status(["modified", mod]), ...status(["deleted", del]),
    ...status(["renamed", ren]), ...status(["conflict", conf]), ...status(["predictive", c("editorGhostText.foreground")]),
    ...status(["ignored", c("gitDecoration.ignoredResourceForeground")]),
    ...status(["hidden", c("disabledForeground")]), ...status(["unreachable", c("disabledForeground")]),
    players: [
      { cursor: accent, background: accent, selection: sel },
      { cursor: c("terminal.ansiBlue"), background: c("terminal.ansiBlue"), selection: alpha(c("terminal.ansiBlue"), 0.24) },
      { cursor: c("terminal.ansiMagenta"), background: c("terminal.ansiMagenta"), selection: alpha(c("terminal.ansiMagenta"), 0.24) },
      { cursor: c("terminal.ansiGreen"), background: c("terminal.ansiGreen"), selection: alpha(c("terminal.ansiGreen"), 0.24) },
    ],
    syntax,
  };
  for (const n of ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"]) {
    const N = n[0].toUpperCase() + n.slice(1);
    style[`terminal.ansi.${n}`] = c(`terminal.ansi${N}`);
    style[`terminal.ansi.bright_${n}`] = c(`terminal.ansiBright${N}`);
    style[`terminal.ansi.dim_${n}`] = alpha(c(`terminal.ansi${N}`), 0.7);
  }
  style["terminal.ansi.background"] = c("terminal.background");
  return { name, appearance: "dark", style };
}

const family = {
  $schema: "https://zed.dev/schema/themes/v0.2.0.json",
  name: "Uzenix",
  author: "Uzenix",
  themes: variants.map(build),
};

const zedDir = path.join(root, "zed");
fs.mkdirSync(path.join(zedDir, "themes"), { recursive: true });
fs.writeFileSync(path.join(zedDir, "themes", "uzenix.json"), JSON.stringify(family, null, 2) + "\n");
fs.writeFileSync(
  path.join(zedDir, "extension.toml"),
  `id = "uzenix"
name = "Uzenix"
version = "${pkg.version}"
schema_version = 1
authors = ["Uzenix"]
description = "Uzenix Soft, Uzenix Vivid and Uzenix Black: premium dark themes with a quiet grey interface and carefully tuned syntax colors."
repository = "${pkg.repository.url}"
`
);
fs.copyFileSync(path.join(root, "LICENSE"), path.join(zedDir, "LICENSE"));
console.log("zed/themes/uzenix.json: " + family.themes.map((t) => t.name).join(", "));
