// Uzenix theme generator: one palette -> full VS Code theme JSON.
const fs = require("fs");
const path = require("path");
// Variant: "soft" (neutral black, code at 88% opacity) or "vivid" (stone-grey
// background, saturated code colours at full strength).
// "black": pure black (#000000) everywhere, One Dark-style code colours at full strength.
const VARIANT = ["vivid", "black"].includes(process.argv[2]) ? process.argv[2] : "soft";
const FULL = VARIANT !== "soft"; // code colours at 100% (no softening)
const out = process.argv[3] || path.join(__dirname, "..", "themes", `uzenix-${VARIANT}.json`);

// ---------------------------------------------------------------- palette
const p = {
  // surfaces: neutral black / charcoal greys, no hue; darkest -> lightest
  bg0: "#0f0f0f", // title bar, activity bar, status bar
  bg1: "#0f0f0f", // sidebar, panels, inactive tabs
  bg2: "#0f0f0f", // editor (same as the sidebar)
  bg3: "#151515", // widgets, popups, inputs
  bg4: "#1c1c1c", // hover / raised
  bg5: "#2f2f32", // strong selection in lists
  line: "#161616", // current line
  border: "#131313",
  borderStrong: "#1c1c1c",

  // foregrounds
  fg: "#d4d4d4",
  fgBright: "#ececec",
  fgMuted: "#9e9e9e",
  fgDim: "#707070",
  fgFaint: "#4a4a4d",
  comment: "#7c7c7c",
  punct: "#8e8e8e",

  // accents
  violet: "#b498f6", // keywords
  blue: "#7aa6f8", // functions
  cyan: "#67c9ea", // types, built-ins
  teal: "#74d6c3", // properties, keys, attributes
  green: "#a7d88d", // strings
  amber: "#edc47f", // classes, interfaces, namespaces
  peach: "#f6a57d", // numbers, booleans, constants
  rose: "#f2869c", // tags, this/self, errors
  orchid: "#e4a3d4", // parameters
  sky: "#93bcd8", // operators
  accent: "#b8b8b8", // UI accent: neutral light grey (colour lives in the code only)
};

// Vivid: same layout, stone-grey surfaces instead of neutral black.
if (VARIANT === "vivid") Object.assign(p, {
  bg0: "#1e1f21", // dark stone grey (almost neutral), everything the same tone like Soft
  bg1: "#1e1f21",
  bg2: "#1e1f21",
  bg3: "#242527",
  bg4: "#2b2c2f",
  bg5: "#3d3e42",
  line: "#232426",
  border: "#232426",
  borderStrong: "#2b2c2f",
  fgFaint: "#56585c",
  accent: "#c8c9cc",
});

// Black: near-black surfaces, almost no visible borders.
if (VARIANT === "black") Object.assign(p, {
  bg0: "#0a0a0a", bg1: "#0a0a0a", bg2: "#0a0a0a",
  bg3: "#141414", // widgets, popups, inputs
  bg4: "#1c1c1c", // hover / raised
  bg5: "#2c2d33", // strong selection in lists
  line: "#121212", border: "#121212", borderStrong: "#1c1c1c",
  fgFaint: "#4e5058", accent: "#c8c8c8",
});


const a = (hex, alpha) => hex + Math.round(alpha * 255).toString(16).padStart(2, "0");

// ---------------------------------------------------------------- workbench
const c = {
  // base
  foreground: p.fg,
  descriptionForeground: p.fgMuted,
  disabledForeground: p.fgFaint,
  errorForeground: p.rose,
  focusBorder: "#2a2a2a",
  contrastBorder: "#00000000",
  "icon.foreground": p.fgMuted,
  "selection.background": a(p.accent, 0.35),
  "widget.shadow": "#00000099",
  "widget.border": p.borderStrong,
  "sash.hoverBorder": a(p.accent, 0.6),
  "textLink.foreground": p.fgBright,
  "textLink.activeForeground": p.fgBright,
  "textBlockQuote.background": p.bg1,
  "textBlockQuote.border": p.borderStrong,
  "textCodeBlock.background": p.bg1,
  "textPreformat.foreground": p.fgMuted,
  "textPreformat.background": p.bg3,
  "textSeparator.foreground": p.borderStrong,
  "progressBar.background": p.accent,

  // window / title bar
  "window.activeBorder": p.border,
  "window.inactiveBorder": p.border,
  "titleBar.activeBackground": p.bg0,
  "titleBar.activeForeground": p.fgMuted,
  "titleBar.inactiveBackground": p.bg0,
  "titleBar.inactiveForeground": p.fgDim,
  "titleBar.border": p.border,
  "menubar.selectionBackground": p.bg4,
  "menubar.selectionForeground": p.fgBright,
  "menu.background": p.bg3,
  "menu.foreground": p.fg,
  "menu.selectionBackground": a(p.accent, 0.22),
  "menu.selectionForeground": p.fgBright,
  "menu.separatorBackground": p.borderStrong,
  "menu.border": p.borderStrong,
  "commandCenter.background": p.bg1,
  "commandCenter.foreground": p.fgMuted,
  "commandCenter.activeBackground": p.bg3,
  "commandCenter.activeForeground": p.fg,
  "commandCenter.border": p.borderStrong,
  "commandCenter.activeBorder": a(p.accent, 0.4),
  "commandCenter.inactiveForeground": p.fgDim,
  "commandCenter.inactiveBorder": p.border,

  // activity bar
  "activityBar.background": p.bg0,
  "activityBar.foreground": p.fg,
  "activityBar.inactiveForeground": p.fgDim,
  "activityBar.activeBorder": p.accent,
  "activityBar.activeBackground": a(p.accent, 0.08),
  "activityBar.activeFocusBorder": p.accent,
  "activityBar.border": p.border,
  "activityBar.dropBorder": p.accent,
  "activityBarBadge.background": p.accent,
  "activityBarBadge.foreground": p.bg0,
  "activityBarTop.foreground": p.fg,
  "activityBarTop.inactiveForeground": p.fgDim,
  "activityBarTop.activeBorder": p.accent,
  "activityBarTop.dropBorder": p.accent,
  "activityErrorBadge.background": p.rose,
  "activityErrorBadge.foreground": p.bg0,
  "activityWarningBadge.background": p.amber,
  "activityWarningBadge.foreground": p.bg0,

  // side bar
  "sideBar.background": p.bg1,
  "sideBar.foreground": p.fgMuted,
  "sideBar.border": p.border,
  "sideBar.dropBackground": a(p.accent, 0.12),
  "sideBarTitle.foreground": p.fgMuted,
  "sideBarSectionHeader.background": p.bg1,
  "sideBarSectionHeader.foreground": p.fg,
  "sideBarSectionHeader.border": p.border,
  "sideBarActivityBarTop.border": p.border,
  "sideBarStickyScroll.background": p.bg1,
  "sideBarStickyScroll.border": p.border,
  "sideBarStickyScroll.shadow": "#00000099",

  // lists & trees (explorer, quick pick, suggest)
  "list.activeSelectionBackground": a(p.accent, 0.2),
  "list.activeSelectionForeground": p.fgBright,
  "list.activeSelectionIconForeground": p.fgBright,
  "list.inactiveSelectionBackground": p.bg4,
  "list.inactiveSelectionForeground": p.fg,
  "list.focusBackground": a(p.accent, 0.14),
  "list.focusForeground": p.fgBright,
  "list.focusOutline": a(p.accent, 0.45),
  "list.inactiveFocusOutline": p.borderStrong,
  "list.hoverBackground": a(p.bg4, 0.7),
  "list.hoverForeground": p.fg,
  "list.highlightForeground": p.fgBright,
  "list.focusHighlightForeground": p.fgBright,
  "list.dropBackground": a(p.accent, 0.15),
  "list.errorForeground": p.rose,
  "list.warningForeground": p.amber,
  "list.invalidItemForeground": p.peach,
  "list.deemphasizedForeground": p.fgDim,
  "list.filterMatchBackground": a(p.accent, 0.18),
  "list.filterMatchBorder": a(p.accent, 0.4),
  "listFilterWidget.background": p.bg3,
  "listFilterWidget.outline": a(p.accent, 0.5),
  "listFilterWidget.noMatchesOutline": a(p.rose, 0.6),
  "listFilterWidget.shadow": "#00000099",
  "tree.indentGuidesStroke": p.borderStrong,
  "tree.inactiveIndentGuidesStroke": p.border,
  "tree.tableColumnsBorder": p.border,
  "tree.tableOddRowsBackground": a(p.bg3, 0.4),

  // editor groups & tabs
  "editorGroup.border": p.border,
  "editorGroup.dropBackground": a(p.accent, 0.1),
  "editorGroup.dropIntoPromptBackground": p.bg3,
  "editorGroup.dropIntoPromptForeground": p.fg,
  "editorGroup.emptyBackground": p.bg2,
  "editorGroup.focusedEmptyBorder": a(p.accent, 0.3),
  "editorGroupHeader.tabsBackground": p.bg0,
  "editorGroupHeader.tabsBorder": p.border,
  "editorGroupHeader.noTabsBackground": p.bg2,
  "editorGroupHeader.border": p.border,
  "tab.activeBackground": p.bg2,
  "tab.activeForeground": p.fgBright,
  "tab.activeBorder": p.bg2,
  "tab.activeBorderTop": p.accent,
  "tab.activeModifiedBorder": p.amber,
  "tab.inactiveBackground": p.bg0,
  "tab.inactiveForeground": p.fgDim,
  "tab.inactiveModifiedBorder": a(p.amber, 0.5),
  "tab.unfocusedActiveBackground": p.bg2,
  "tab.unfocusedActiveForeground": p.fgMuted,
  "tab.unfocusedActiveBorder": p.bg2,
  "tab.unfocusedActiveBorderTop": a(p.accent, 0.35),
  "tab.unfocusedActiveModifiedBorder": a(p.amber, 0.6),
  "tab.unfocusedInactiveBackground": p.bg0,
  "tab.unfocusedInactiveForeground": p.fgFaint,
  "tab.unfocusedInactiveModifiedBorder": a(p.amber, 0.3),
  "tab.unfocusedHoverBackground": p.bg3,
  "tab.unfocusedHoverForeground": p.fgMuted,
  "tab.hoverBackground": p.bg3,
  "tab.hoverForeground": p.fg,
  "tab.border": p.border,
  "tab.lastPinnedBorder": p.borderStrong,
  "tab.dragAndDropBorder": p.accent,
  "tab.selectedBackground": p.bg2,
  "tab.selectedForeground": p.fgBright,
  "tab.selectedBorderTop": p.accent,

  // breadcrumbs
  "breadcrumb.background": p.bg2,
  "breadcrumb.foreground": p.fgDim,
  "breadcrumb.focusForeground": p.fg,
  "breadcrumb.activeSelectionForeground": p.fgBright,
  "breadcrumbPicker.background": p.bg3,

  // editor core
  "editor.background": p.bg2,
  "editor.foreground": p.fg,
  "editorLineNumber.foreground": "#58585b",
  "editorLineNumber.activeForeground": p.fgMuted,
  "editorLineNumber.dimmedForeground": a(p.fgFaint, 0.6),
  "editorCursor.foreground": p.accent,
  "editorCursor.background": p.bg2,
  "editorMultiCursor.primary.foreground": p.accent,
  "editorMultiCursor.secondary.foreground": p.fgMuted,
  "editor.lineHighlightBackground": p.line,
  "editor.lineHighlightBorder": "#00000000",
  "editor.rangeHighlightBackground": a(p.accent, 0.07),
  "editor.symbolHighlightBackground": a(p.amber, 0.14),
  "editor.selectionBackground": a(p.accent, 0.28),
  "editor.selectionForeground": p.fgBright,
  "editor.inactiveSelectionBackground": a(p.accent, 0.14),
  "editor.selectionHighlightBackground": a(p.accent, 0.14),
  "editor.selectionHighlightBorder": a(p.accent, 0.3),
  "editor.wordHighlightBackground": a(p.accent, 0.13),
  "editor.wordHighlightBorder": a(p.accent, 0.28),
  "editor.wordHighlightStrongBackground": a(p.accent, 0.16),
  "editor.wordHighlightStrongBorder": a(p.accent, 0.32),
  "editor.wordHighlightTextBackground": a(p.accent, 0.1),
  "editor.findMatchBackground": a(p.amber, 0.32),
  "editor.findMatchBorder": p.amber,
  "editor.findMatchHighlightBackground": a(p.amber, 0.15),
  "editor.findMatchHighlightBorder": a(p.amber, 0.25),
  "editor.findRangeHighlightBackground": a(p.accent, 0.06),
  "editor.hoverHighlightBackground": a(p.accent, 0.12),
  "editor.linkedEditingBackground": a(p.accent, 0.12),
  "editor.foldBackground": a(p.accent, 0.07),
  "editor.foldPlaceholderForeground": p.fgDim,
  "editorLink.activeForeground": p.fgBright,
  "editorWhitespace.foreground": p.fgFaint,
  "editorIndentGuide.background1": p.border,
  "editorIndentGuide.activeBackground1": p.fgFaint,
  "editorRuler.foreground": p.border,
  "editorCodeLens.foreground": p.fgDim,
  "editorLightBulb.foreground": p.amber,
  "editorLightBulbAutoFix.foreground": p.teal,
  "editorLightBulbAi.foreground": p.accent,
  "editorBracketMatch.background": a(p.accent, 0.12),
  "editorBracketMatch.border": a(p.accent, 0.5),
  "editorBracketHighlight.foreground1": p.amber,
  "editorBracketHighlight.foreground2": p.violet,
  "editorBracketHighlight.foreground3": p.cyan,
  "editorBracketHighlight.foreground4": p.orchid,
  "editorBracketHighlight.foreground5": p.green,
  "editorBracketHighlight.foreground6": p.blue,
  "editorBracketHighlight.unexpectedBracket.foreground": p.rose,
  "editorBracketPairGuide.activeBackground1": a(p.amber, 0.5),
  "editorBracketPairGuide.activeBackground2": a(p.violet, 0.5),
  "editorBracketPairGuide.activeBackground3": a(p.cyan, 0.5),
  "editorBracketPairGuide.activeBackground4": a(p.orchid, 0.5),
  "editorBracketPairGuide.activeBackground5": a(p.green, 0.5),
  "editorBracketPairGuide.activeBackground6": a(p.blue, 0.5),
  "editorUnicodeHighlight.border": p.fgMuted,
  "editorUnnecessaryCode.opacity": "#00000077",
  "editorGhostText.foreground": p.fgDim,
  "editorInlayHint.background": a(p.bg4, 0.6),
  "editorInlayHint.foreground": p.fgDim,
  "editorInlayHint.typeForeground": a(p.accent, 0.7),
  "editorInlayHint.parameterForeground": a(p.accent, 0.7),
  "editorStickyScroll.background": p.bg2,
  "editorStickyScroll.border": p.border,
  "editorStickyScroll.shadow": "#00000099",
  "editorStickyScrollHover.background": p.bg3,

  // gutter & diagnostics
  "editorGutter.background": p.bg2,
  "editorGutter.modifiedBackground": a(p.blue, 0.75),
  "editorGutter.addedBackground": a(p.green, 0.7),
  "editorGutter.deletedBackground": a(p.rose, 0.8),
  "editorGutter.foldingControlForeground": p.fgDim,
  "editorGutter.commentRangeForeground": p.fgFaint,
  "editorError.foreground": p.rose,
  "editorWarning.foreground": p.amber,
  "editorInfo.foreground": p.cyan,
  "editorHint.foreground": a(p.teal, 0.8),
  "problemsErrorIcon.foreground": p.rose,
  "problemsWarningIcon.foreground": p.amber,
  "problemsInfoIcon.foreground": p.cyan,

  // overview ruler & minimap
  "editorOverviewRuler.border": p.border,
  "editorOverviewRuler.background": p.bg2,
  "editorOverviewRuler.findMatchForeground": a(p.amber, 0.7),
  "editorOverviewRuler.rangeHighlightForeground": a(p.accent, 0.4),
  "editorOverviewRuler.selectionHighlightForeground": a(p.accent, 0.5),
  "editorOverviewRuler.wordHighlightForeground": a(p.blue, 0.5),
  "editorOverviewRuler.wordHighlightStrongForeground": a(p.violet, 0.5),
  "editorOverviewRuler.modifiedForeground": a(p.blue, 0.6),
  "editorOverviewRuler.addedForeground": a(p.green, 0.6),
  "editorOverviewRuler.deletedForeground": a(p.rose, 0.6),
  "editorOverviewRuler.errorForeground": p.rose,
  "editorOverviewRuler.warningForeground": p.amber,
  "editorOverviewRuler.infoForeground": p.cyan,
  "editorOverviewRuler.bracketMatchForeground": a(p.accent, 0.6),
  "minimap.background": p.bg2,
  "minimap.findMatchHighlight": a(p.amber, 0.6),
  "minimap.selectionHighlight": a(p.accent, 0.5),
  "minimap.selectionOccurrenceHighlight": a(p.accent, 0.35),
  "minimap.errorHighlight": a(p.rose, 0.8),
  "minimap.warningHighlight": a(p.amber, 0.8),
  "minimap.infoHighlight": a(p.cyan, 0.7),
  "minimap.foregroundOpacity": "#000000cc",
  "minimapSlider.background": a(p.fgFaint, 0.18),
  "minimapSlider.hoverBackground": a(p.fgFaint, 0.3),
  "minimapSlider.activeBackground": a(p.fgFaint, 0.42),
  "minimapGutter.addedBackground": a(p.green, 0.7),
  "minimapGutter.modifiedBackground": a(p.blue, 0.7),
  "minimapGutter.deletedBackground": a(p.rose, 0.7),

  // scrollbars
  "scrollbar.shadow": "#00000088",
  "scrollbarSlider.background": a(p.fgFaint, 0.22),
  "scrollbarSlider.hoverBackground": a(p.fgFaint, 0.38),
  "scrollbarSlider.activeBackground": a(p.fgFaint, 0.55),

  // widgets: find, suggest, hover, peek
  "editorWidget.background": p.bg3,
  "editorWidget.foreground": p.fg,
  "editorWidget.border": p.borderStrong,
  "editorWidget.resizeBorder": a(p.accent, 0.5),
  "editorSuggestWidget.background": p.bg3,
  "editorSuggestWidget.border": p.borderStrong,
  "editorSuggestWidget.foreground": p.fg,
  "editorSuggestWidget.selectedBackground": a(p.accent, 0.2),
  "editorSuggestWidget.selectedForeground": p.fgBright,
  "editorSuggestWidget.selectedIconForeground": p.fgBright,
  "editorSuggestWidget.highlightForeground": p.fgBright,
  "editorSuggestWidget.focusHighlightForeground": p.fgBright,
  "editorSuggestWidgetStatus.foreground": p.fgDim,
  "editorHoverWidget.background": p.bg3,
  "editorHoverWidget.foreground": p.fg,
  "editorHoverWidget.border": p.borderStrong,
  "editorHoverWidget.highlightForeground": p.fgBright,
  "editorHoverWidget.statusBarBackground": p.bg1,
  "editorMarkerNavigation.background": p.bg3,
  "editorMarkerNavigationError.background": p.rose,
  "editorMarkerNavigationError.headerBackground": a(p.rose, 0.1),
  "editorMarkerNavigationWarning.background": p.amber,
  "editorMarkerNavigationWarning.headerBackground": a(p.amber, 0.1),
  "editorMarkerNavigationInfo.background": p.cyan,
  "editorMarkerNavigationInfo.headerBackground": a(p.cyan, 0.1),
  "peekView.border": a(p.accent, 0.5),
  "peekViewEditor.background": p.bg1,
  "peekViewEditor.matchHighlightBackground": a(p.amber, 0.25),
  "peekViewEditor.matchHighlightBorder": a(p.amber, 0.4),
  "peekViewEditorGutter.background": p.bg1,
  "peekViewEditorStickyScroll.background": p.bg1,
  "peekViewResult.background": p.bg0,
  "peekViewResult.fileForeground": p.fg,
  "peekViewResult.lineForeground": p.fgMuted,
  "peekViewResult.matchHighlightBackground": a(p.amber, 0.25),
  "peekViewResult.selectionBackground": a(p.accent, 0.2),
  "peekViewResult.selectionForeground": p.fgBright,
  "peekViewTitle.background": p.bg3,
  "peekViewTitleLabel.foreground": p.fgBright,
  "peekViewTitleDescription.foreground": p.fgMuted,

  // inputs, dropdowns, buttons, checkboxes
  "input.background": p.bg1,
  "input.foreground": p.fg,
  "input.border": p.borderStrong,
  "input.placeholderForeground": p.fgDim,
  "inputOption.activeBackground": a(p.accent, 0.25),
  "inputOption.activeBorder": a(p.accent, 0.6),
  "inputOption.activeForeground": p.fgBright,
  "inputOption.hoverBackground": p.bg4,
  "inputValidation.errorBackground": "#2a1d20",
  "inputValidation.errorBorder": a(p.rose, 0.7),
  "inputValidation.errorForeground": p.fg,
  "inputValidation.warningBackground": "#2a2620",
  "inputValidation.warningBorder": a(p.amber, 0.7),
  "inputValidation.warningForeground": p.fg,
  "inputValidation.infoBackground": "#1c2427",
  "inputValidation.infoBorder": a(p.cyan, 0.7),
  "inputValidation.infoForeground": p.fg,
  "dropdown.background": p.bg3,
  "dropdown.listBackground": p.bg3,
  "dropdown.foreground": p.fg,
  "dropdown.border": p.borderStrong,
  "button.background": "#161615",
  "button.foreground": "#f0f0f0",
  "button.hoverBackground": "#181818",
  "button.border": "#00000000",
  "button.separator": a("#f0f0f0", 0.35),
  "button.secondaryBackground": p.bg4,
  "button.secondaryForeground": p.fg,
  "button.secondaryHoverBackground": p.bg5,
  "checkbox.background": p.bg3,
  "checkbox.foreground": p.fg,
  "checkbox.border": p.borderStrong,
  "checkbox.selectBackground": p.bg3,
  "checkbox.selectBorder": p.accent,
  "radio.activeBackground": a(p.accent, 0.25),
  "radio.activeBorder": p.accent,
  "radio.activeForeground": p.fgBright,
  "radio.inactiveBorder": p.borderStrong,
  "radio.inactiveForeground": p.fgMuted,
  "toolbar.hoverBackground": a(p.bg4, 0.8),
  "toolbar.activeBackground": p.bg5,
  "keybindingLabel.background": "#161615",
  "keybindingLabel.foreground": p.fg,
  "keybindingLabel.border": p.borderStrong,
  "keybindingLabel.bottomBorder": p.borderStrong,
  "keybindingTable.headerBackground": p.bg3,
  "keybindingTable.rowsBackground": a(p.bg3, 0.4),
  "badge.background": a(p.accent, 0.22),
  "badge.foreground": p.fgBright,

  // quick input / command palette
  "quickInput.background": p.bg3,
  "quickInput.foreground": p.fg,
  "quickInputTitle.background": p.bg4,
  "quickInputList.focusBackground": p.bg4,
  "quickInputList.focusForeground": p.fgBright,
  "quickInputList.focusIconForeground": p.fgBright,
  "pickerGroup.border": p.borderStrong,
  "pickerGroup.foreground": p.fgMuted,

  // notifications
  "notifications.background": p.bg3,
  "notifications.foreground": p.fg,
  "notifications.border": p.borderStrong,
  "notificationCenter.border": p.borderStrong,
  "notificationCenterHeader.background": p.bg4,
  "notificationCenterHeader.foreground": p.fg,
  "notificationToast.border": p.borderStrong,
  "notificationLink.foreground": p.fgBright,
  "notificationsErrorIcon.foreground": p.rose,
  "notificationsWarningIcon.foreground": p.amber,
  "notificationsInfoIcon.foreground": p.cyan,

  // panel
  "panel.background": p.bg1,
  "panel.border": p.border,
  "panel.dropBorder": p.accent,
  "panelTitle.activeForeground": p.fg,
  "panelTitle.activeBorder": p.accent,
  "panelTitle.inactiveForeground": p.fgDim,
  "panelInput.border": p.borderStrong,
  "panelSection.border": p.border,
  "panelSectionHeader.background": p.bg1,
  "panelSectionHeader.foreground": p.fg,
  "panelStickyScroll.background": p.bg1,
  "outputView.background": p.bg1,

  // terminal
  "terminal.background": p.bg1,
  "terminal.foreground": p.fg,
  "terminal.border": p.border,
  "terminal.selectionBackground": a(p.accent, 0.3),
  "terminal.inactiveSelectionBackground": a(p.accent, 0.15),
  "terminal.findMatchBackground": a(p.amber, 0.35),
  "terminal.findMatchHighlightBackground": a(p.amber, 0.15),
  "terminalCursor.foreground": p.accent,
  "terminalCursor.background": p.bg1,
  "terminal.dropBackground": a(p.accent, 0.12),
  "terminalCommandDecoration.defaultBackground": p.fgFaint,
  "terminalCommandDecoration.successBackground": p.green,
  "terminalCommandDecoration.errorBackground": p.rose,
  "terminalOverviewRuler.cursorForeground": a(p.accent, 0.6),
  "terminalStickyScroll.background": p.bg1,
  "terminal.ansiBlack": "#1d1d1f",
  "terminal.ansiRed": p.rose,
  "terminal.ansiGreen": p.green,
  "terminal.ansiYellow": p.amber,
  "terminal.ansiBlue": p.blue,
  "terminal.ansiMagenta": p.violet,
  "terminal.ansiCyan": p.cyan,
  "terminal.ansiWhite": "#b4b4b4",
  "terminal.ansiBrightBlack": "#5c5c5c",
  "terminal.ansiBrightRed": "#f7a5b5",
  "terminal.ansiBrightGreen": "#bfe5a9",
  "terminal.ansiBrightYellow": "#f5d79f",
  "terminal.ansiBrightBlue": "#9fbdfb",
  "terminal.ansiBrightMagenta": "#cbb6fa",
  "terminal.ansiBrightCyan": "#8dd9f1",
  "terminal.ansiBrightWhite": "#ececec",

  // status bar
  "statusBar.background": p.bg0,
  "statusBar.foreground": p.fgMuted,
  "statusBar.border": p.border,
  "statusBar.focusBorder": a(p.accent, 0.5),
  "statusBar.noFolderBackground": p.bg0,
  "statusBar.noFolderForeground": p.fgMuted,
  "statusBar.noFolderBorder": p.border,
  "statusBar.debuggingBackground": "#262628",
  "statusBar.debuggingForeground": "#f7c3cf",
  "statusBar.debuggingBorder": a(p.accent, 0.5),
  "statusBarItem.hoverBackground": p.bg4,
  "statusBarItem.hoverForeground": p.fg,
  "statusBarItem.activeBackground": p.bg5,
  "statusBarItem.focusBorder": a(p.accent, 0.5),
  "statusBarItem.remoteBackground": p.bg0,
  "statusBarItem.remoteForeground": "#f0f0f0",
  "statusBarItem.remoteHoverBackground": p.bg4,
  "statusBarItem.prominentBackground": p.bg4,
  "statusBarItem.prominentForeground": p.fg,
  "statusBarItem.prominentHoverBackground": p.bg5,
  "statusBarItem.errorBackground": "#2e1f22",
  "statusBarItem.errorForeground": p.rose,
  "statusBarItem.warningBackground": "#2b2620",
  "statusBarItem.warningForeground": p.amber,
  "statusBarItem.compactHoverBackground": p.bg4,
  "statusBarItem.offlineBackground": "#2b2620",
  "statusBarItem.offlineForeground": p.amber,

  // git decorations & SCM
  "gitDecoration.addedResourceForeground": p.green,
  "gitDecoration.modifiedResourceForeground": p.blue,
  "gitDecoration.deletedResourceForeground": p.rose,
  "gitDecoration.renamedResourceForeground": p.teal,
  "gitDecoration.untrackedResourceForeground": p.teal,
  "gitDecoration.ignoredResourceForeground": p.fgFaint,
  "gitDecoration.conflictingResourceForeground": p.peach,
  "gitDecoration.stageModifiedResourceForeground": p.violet,
  "gitDecoration.stageDeletedResourceForeground": p.rose,
  "gitDecoration.submoduleResourceForeground": p.amber,
  "scmGraph.foreground1": p.amber,
  "scmGraph.foreground2": p.violet,
  "scmGraph.foreground3": p.cyan,
  "scmGraph.foreground4": p.green,
  "scmGraph.foreground5": p.orchid,
  "scmGraph.historyItemRefColor": p.blue,
  "scmGraph.historyItemRemoteRefColor": p.violet,
  "scmGraph.historyItemBaseRefColor": p.amber,
  "scmGraph.historyItemHoverDefaultLabelForeground": p.fg,
  "scmGraph.historyItemHoverLabelForeground": p.bg0,

  // diff editor
  "diffEditor.insertedTextBackground": a(p.green, 0.13),
  "diffEditor.removedTextBackground": a(p.rose, 0.14),
  "diffEditor.insertedLineBackground": a(p.green, 0.07),
  "diffEditor.removedLineBackground": a(p.rose, 0.08),
  "diffEditor.border": p.border,
  "diffEditor.diagonalFill": a(p.fgFaint, 0.35),
  "diffEditor.unchangedRegionBackground": p.bg1,
  "diffEditor.unchangedRegionForeground": p.fgDim,
  "diffEditor.move.border": a(p.accent, 0.4),
  "diffEditorGutter.insertedLineBackground": a(p.green, 0.15),
  "diffEditorGutter.removedLineBackground": a(p.rose, 0.15),
  "diffEditorOverview.insertedForeground": a(p.green, 0.6),
  "diffEditorOverview.removedForeground": a(p.rose, 0.6),
  "multiDiffEditor.headerBackground": p.bg1,
  "multiDiffEditor.background": p.bg2,
  "multiDiffEditor.border": p.border,

  // merge conflicts
  "merge.currentHeaderBackground": a(p.teal, 0.3),
  "merge.currentContentBackground": a(p.teal, 0.1),
  "merge.incomingHeaderBackground": a(p.blue, 0.3),
  "merge.incomingContentBackground": a(p.blue, 0.1),
  "merge.commonHeaderBackground": a(p.fgFaint, 0.4),
  "merge.commonContentBackground": a(p.fgFaint, 0.15),
  "merge.border": p.borderStrong,
  "editorOverviewRuler.currentContentForeground": a(p.teal, 0.6),
  "editorOverviewRuler.incomingContentForeground": a(p.blue, 0.6),
  "editorOverviewRuler.commonContentForeground": a(p.fgFaint, 0.6),

  // search
  "search.resultsInfoForeground": p.fgMuted,
  "searchEditor.findMatchBackground": a(p.amber, 0.18),
  "searchEditor.findMatchBorder": a(p.amber, 0.4),
  "searchEditor.textInputBorder": p.borderStrong,

  // debugging
  "debugToolBar.background": p.bg3,
  "debugToolBar.border": p.borderStrong,
  "editor.stackFrameHighlightBackground": a(p.amber, 0.12),
  "editor.focusedStackFrameHighlightBackground": a(p.accent, 0.12),
  "debugIcon.breakpointForeground": p.rose,
  "debugIcon.breakpointDisabledForeground": a(p.rose, 0.45),
  "debugIcon.breakpointUnverifiedForeground": p.fgDim,
  "debugIcon.breakpointCurrentStackframeForeground": p.amber,
  "debugIcon.breakpointStackframeForeground": p.teal,
  "debugIcon.startForeground": p.green,
  "debugIcon.pauseForeground": p.fgBright,
  "debugIcon.stopForeground": p.rose,
  "debugIcon.disconnectForeground": p.rose,
  "debugIcon.restartForeground": p.green,
  "debugIcon.stepOverForeground": p.fgBright,
  "debugIcon.stepIntoForeground": p.fgBright,
  "debugIcon.stepOutForeground": p.fgBright,
  "debugIcon.continueForeground": p.fgBright,
  "debugIcon.stepBackForeground": p.fgBright,
  "debugTokenExpression.name": p.teal,
  "debugTokenExpression.value": p.fgMuted,
  "debugTokenExpression.string": p.green,
  "debugTokenExpression.boolean": p.peach,
  "debugTokenExpression.number": p.peach,
  "debugTokenExpression.error": p.rose,
  "debugTokenExpression.type": p.cyan,
  "debugView.exceptionLabelBackground": "#4a2a30",
  "debugView.exceptionLabelForeground": p.fgBright,
  "debugView.stateLabelBackground": p.bg4,
  "debugView.stateLabelForeground": p.fg,
  "debugView.valueChangedHighlight": a(p.accent, 0.4),
  "debugConsole.infoForeground": p.cyan,
  "debugConsole.warningForeground": p.amber,
  "debugConsole.errorForeground": p.rose,
  "debugConsole.sourceForeground": p.fgMuted,
  "debugConsoleInputIcon.foreground": p.accent,
  "debugExceptionWidget.background": "#2a1d20",
  "debugExceptionWidget.border": a(p.rose, 0.5),

  // testing
  "testing.iconPassed": p.green,
  "testing.iconFailed": p.rose,
  "testing.iconErrored": p.rose,
  "testing.iconQueued": p.amber,
  "testing.iconUnset": p.fgDim,
  "testing.iconSkipped": p.fgDim,
  "testing.runAction": p.green,
  "testing.peekBorder": a(p.rose, 0.6),
  "testing.peekHeaderBackground": a(p.rose, 0.08),
  "testing.message.error.lineBackground": a(p.rose, 0.08),
  "testing.message.info.lineBackground": a(p.cyan, 0.06),
  "testing.coveredBackground": a(p.green, 0.1),
  "testing.uncoveredBackground": a(p.rose, 0.1),

  // misc
  "settings.headerForeground": p.fgBright,
  "settings.modifiedItemIndicator": p.accent,
  "settings.focusedRowBackground": a(p.bg4, 0.5),
  "settings.rowHoverBackground": a(p.bg4, 0.35),
  "settings.focusedRowBorder": a(p.accent, 0.3),
  "settings.dropdownBackground": p.bg3,
  "settings.dropdownBorder": p.borderStrong,
  "settings.textInputBackground": p.bg1,
  "settings.textInputBorder": p.borderStrong,
  "settings.numberInputBackground": p.bg1,
  "settings.numberInputBorder": p.borderStrong,
  "settings.checkboxBackground": p.bg3,
  "settings.checkboxBorder": p.borderStrong,
  "welcomePage.background": p.bg2,
  "welcomePage.tileBackground": p.bg3,
  "welcomePage.tileHoverBackground": p.bg4,
  "welcomePage.tileBorder": p.borderStrong,
  "welcomePage.progress.foreground": p.accent,
  "walkThrough.embeddedEditorBackground": p.bg1,
  "extensionButton.prominentBackground": "#161615",
  "extensionButton.prominentForeground": "#f0f0f0",
  "extensionButton.prominentHoverBackground": "#181818",
  "extensionBadge.remoteBackground": p.accent,
  "extensionBadge.remoteForeground": p.bg0,
  "extensionIcon.starForeground": p.amber,
  "extensionIcon.verifiedForeground": p.fgBright,
  "extensionIcon.preReleaseForeground": p.fgMuted,
  "editorOverviewRuler.commentForeground": p.fgFaint,
  "notebook.cellBorderColor": p.border,
  "notebook.focusedCellBorder": a(p.accent, 0.5),
  "notebook.cellEditorBackground": p.bg1,
  "notebook.cellToolbarSeparator": p.border,
  "notebook.focusedEditorBorder": a(p.accent, 0.4),
  "notebook.selectedCellBackground": a(p.bg4, 0.4),
  "notebook.outputContainerBackgroundColor": p.bg1,
  "notebookStatusSuccessIcon.foreground": p.green,
  "notebookStatusErrorIcon.foreground": p.rose,
  "notebookStatusRunningIcon.foreground": p.blue,
  "charts.foreground": p.fg,
  "charts.lines": p.fgFaint,
  "charts.red": p.rose,
  "charts.blue": p.blue,
  "charts.yellow": p.amber,
  "charts.orange": p.peach,
  "charts.green": p.green,
  "charts.purple": p.violet,
  "chat.requestBackground": a(p.bg3, 0.6),
  "chat.requestBorder": p.border,
  "chat.slashCommandBackground": a(p.accent, 0.18),
  "chat.slashCommandForeground": p.fgMuted,
  "chat.avatarBackground": p.bg4,
  "chat.avatarForeground": p.fg,
  "chat.editedFileForeground": p.fgBright,
  "inlineChat.background": p.bg3,
  "inlineChat.border": p.borderStrong,
  "inlineChatInput.background": p.bg1,
  "inlineChatInput.border": p.borderStrong,
  "inlineChatInput.focusBorder": a(p.accent, 0.5),
  "symbolIcon.arrayForeground": p.fgMuted,
  "symbolIcon.booleanForeground": p.fgMuted,
  "symbolIcon.classForeground": p.fgMuted,
  "symbolIcon.colorForeground": p.fgMuted,
  "symbolIcon.constantForeground": p.fgMuted,
  "symbolIcon.constructorForeground": p.fgMuted,
  "symbolIcon.enumeratorForeground": p.fgMuted,
  "symbolIcon.enumeratorMemberForeground": p.fgMuted,
  "symbolIcon.eventForeground": p.fgMuted,
  "symbolIcon.fieldForeground": p.fgMuted,
  "symbolIcon.fileForeground": p.fgMuted,
  "symbolIcon.folderForeground": p.fgMuted,
  "symbolIcon.functionForeground": p.fgMuted,
  "symbolIcon.interfaceForeground": p.fgMuted,
  "symbolIcon.keyForeground": p.fgMuted,
  "symbolIcon.keywordForeground": p.fgMuted,
  "symbolIcon.methodForeground": p.fgMuted,
  "symbolIcon.moduleForeground": p.fgMuted,
  "symbolIcon.namespaceForeground": p.fgMuted,
  "symbolIcon.nullForeground": p.fgMuted,
  "symbolIcon.numberForeground": p.fgMuted,
  "symbolIcon.objectForeground": p.fgMuted,
  "symbolIcon.operatorForeground": p.fgMuted,
  "symbolIcon.packageForeground": p.fgMuted,
  "symbolIcon.propertyForeground": p.fgMuted,
  "symbolIcon.referenceForeground": p.fgMuted,
  "symbolIcon.snippetForeground": p.fgMuted,
  "symbolIcon.stringForeground": p.fgMuted,
  "symbolIcon.structForeground": p.fgMuted,
  "symbolIcon.textForeground": p.fg,
  "symbolIcon.typeParameterForeground": p.fgMuted,
  "symbolIcon.unitForeground": p.fgMuted,
  "symbolIcon.variableForeground": p.fg,
};

// Black: the Hyper-style editor details.
if (VARIANT === "black") Object.assign(c, {
  "editorCursor.foreground": "#14fa50",
  "editorMultiCursor.primary.foreground": "#14fa50",
  "terminalCursor.foreground": "#14fa50",
  "editor.selectionBackground": "#484e5b",
  "editor.inactiveSelectionBackground": "#484e5b80",
  "editorLineNumber.foreground": "#495162",
  "editorLineNumber.activeForeground": "#aab1c0",
});

// Vivid: the few fixed neutral greys of the UI get the blue tint as well.
if (VARIANT === "vivid") {
  const tint = { "#161615": "#28292c", "#181818": "#2f3033", "#2a2a2a": "#3a3b3f", "#1d1d1f": "#242527", "#262628": "#2b2c2f", "#5c5c5c": "#636468", "#58585b": "#606165" };
  for (const k of Object.keys(c)) if (tint[c[k]]) c[k] = tint[c[k]];
}

// ---------------------------------------------------------------- syntax palette
// Code colours follow a minimal "Min Dark"-style scheme: mostly neutral text,
// a handful of accents. The UI above keeps its own neutral palette.
Object.assign(p, {
  violet: "#fc8f9c", // keywords, storage, operators (pastel rose)
  sky: "#fc8f9c", // operators
  blue: "#55b6b3", // functions, methods (lavender)
  cyan: "#55b6b3", // types, built-ins
  amber: "#55b6b3", // classes, interfaces, namespaces
  green: "#ffb988", // strings, tags (peach)
  peach: "#6fdbe8", // constants, booleans, nil, self, objects (aqua)
  rose: "#6fdbe8", // this / self, language variables
  teal: "#82aaff", // properties, object keys, table keys, JSON / YAML keys (light green)
  orchid: "#ffd166", // parameters (gold)
  number: "#b0b655", // numbers share the constant colour
  variable: "#b3d4fc", // local variables and identifiers (pale blue)
  comment: "#7d8590",
  punct: "#b4b4b4",
});
// Vivid: its own, stronger code palette on the grey background, at full strength.
if (VARIANT === "vivid") Object.assign(p, {
  violet: "#ff5f87", // keywords, tags (hot pink)
  sky: "#ff5f87", // operators
  blue: "#4fe0e6", // functions, methods (turquoise)
  cyan: "#4fe0e6", // types, built-ins
  amber: "#4fe0e6", // classes, interfaces, namespaces
  green: "#ffa05c", // strings (orange)
  peach: "#7cc7ff", // constants, nil, self (sky blue)
  rose: "#7cc7ff", // this / self, language variables
  teal: "#6fa8ff", // properties, object keys (blue)
  orchid: "#ffcc4d", // parameters, CSS selectors (gold)
  number: "#c6e94b", // numbers, units (lime)
  variable: "#e4e6ea", // variables (soft white)
  comment: "#6f737a", // comments (neutral grey)
});
// Black: its own neon palette on near-black, at full strength. Cool hues, one warm accent.
if (VARIANT === "black") Object.assign(p, {
  violet: "#4d8dff", // keywords, storage (electric blue)
  sky: "#4d8dff", // operators
  blue: "#00e5ff", // functions, methods (cyan)
  cyan: "#3dffb0", // built-in types, CSS values (mint)
  amber: "#3dffb0", // classes, interfaces, namespaces (mint)
  green: "#b8ff5c", // strings (lime)
  peach: "#ff9e3d", // constants, nil (orange, the only warm colour)
  rose: "#ff9e3d", // this / self
  teal: "#a9b8ff", // properties, object keys, CSS property names (periwinkle)
  orchid: "#ff6fb5", // parameters, CSS selectors (pink)
  number: "#ff9e3d", // numbers (orange)
  variable: "#d6deeb", // variables (pale blue-grey)
  comment: "#6b7280", // comments
  punct: "#b4b4b4",
});
// Identifiers that a grammar leaves unscoped (common in Lua) use the editor
// foreground, so give it the variable colour too.
c["editor.foreground"] = p.variable;
const brackets = ["#b4b4b4", "#b4b4b4", "#b4b4b4", "#b4b4b4", "#b4b4b4", "#b4b4b4"];
brackets.forEach((col, i) => {
  c[`editorBracketHighlight.foreground${i + 1}`] = col;
  c[`editorBracketPairGuide.activeBackground${i + 1}`] = a(col, 0.5);
});

// ---------------------------------------------------------------- TextMate
const rules = [];
const r = (name, scope, foreground, fontStyle) => {
  const settings = {};
  if (foreground) settings.foreground = foreground;
  if (fontStyle !== undefined) settings.fontStyle = fontStyle;
  rules.push({ name, scope, settings });
};

// --- foundations
r("Comments", ["comment", "punctuation.definition.comment", "string.comment"], p.comment, "italic");
r("Doc comment tags", ["comment.block.documentation storage.type", "comment.block.documentation keyword", "storage.type.class.jsdoc", "keyword.other.phpdoc", "comment keyword.codetag.notation", "storage.type.class.luadoc", "storage.type.annotation.lua", "keyword.other.unit.luadoc"], a(p.violet, 0.75), "italic");
r("Doc comment types & params", ["comment.block.documentation entity.name.type", "comment.block.documentation variable", "comment.block.documentation support.type", "entity.name.type.instance.jsdoc", "variable.other.jsdoc", "entity.name.type.lua", "comment support.class.lua", "comment variable.lua"], a(p.cyan, 0.7), "italic");
r("Variables", ["variable", "variable.other", "variable.other.readwrite", "meta.definition.variable.name", "support.variable.property.dom", "entity.name.variable"], p.variable);
r("Punctuation", ["punctuation", "meta.brace", "meta.delimiter", "punctuation.separator", "punctuation.terminator", "punctuation.accessor", "punctuation.definition.parameters", "punctuation.definition.block", "punctuation.definition.array", "punctuation.section"], p.punct);
r("Invalid", ["invalid", "invalid.illegal"], p.violet, "underline");
r("Deprecated", ["invalid.deprecated"], p.fgDim, "strikethrough");

// --- keywords & operators
r("Keywords", ["keyword", "keyword.control", "keyword.other", "storage.type", "storage.modifier", "keyword.local.lua", "keyword.function.lua"], p.violet);
r("Control flow (soft italic)", ["keyword.control.flow", "keyword.control.return", "keyword.control.conditional", "keyword.control.loop", "keyword.control.trycatch", "keyword.control.exception"], p.violet, "italic");
r("Import / export keywords", ["keyword.control.import", "keyword.control.export", "keyword.control.from", "keyword.control.as", "keyword.control.default", "keyword.other.import", "keyword.other.use.php", "keyword.other.namespace", "keyword.control.directive", "keyword.control.require.lua"], p.violet, "italic");
r("Operators", ["keyword.operator", "keyword.operator.arithmetic", "keyword.operator.logical", "keyword.operator.bitwise", "keyword.operator.ternary", "keyword.operator.spread", "keyword.operator.rest", "keyword.operator.optional", "keyword.operator.type.annotation", "keyword.operator.concatenation.lua", "punctuation.separator.key-value", "punctuation.accessor.optional", "storage.type.function.arrow"], p.sky);
r("Word operators", ["keyword.operator.new", "keyword.operator.expression", "keyword.operator.logical.python", "keyword.operator.instanceof", "keyword.operator.typeof", "keyword.operator.delete", "keyword.operator.void", "keyword.operator.sizeof", "keyword.operator.wordlike", "keyword.operator.lua", "keyword.operator.logical.lua"], p.violet);

// --- functions
r("Functions", ["entity.name.function", "meta.function-call entity.name.function", "variable.function", "support.function.any-method", "meta.function-call.generic", "meta.function-call.python", "entity.name.function.member", "entity.name.method"], p.blue);
r("Built-in functions", ["support.function", "support.function.builtin", "support.function.library.lua", "support.function.lua", "support.function.console", "support.function.dom", "support.function.magic", "meta.function-call support.function", "support.function.construct.php"], p.cyan);
r("Function declarations (names being defined)", ["entity.name.function.lua", "meta.definition.function entity.name.function", "meta.definition.method entity.name.function", "meta.function entity.name.function", "meta.function.python entity.name.function"], p.blue);
r("Decorators & annotations", ["meta.decorator", "meta.decorator entity.name.function", "entity.name.function.decorator", "punctuation.decorator", "storage.type.annotation", "meta.attribute.cs entity.name.type", "entity.other.attribute-name.pragma"], p.blue, "italic");
r("Constructors / new expressions", ["meta.class.instance.constructor entity.name.type", "new.expr entity.name.type"], p.amber);

// --- parameters
r("Parameters", ["variable.parameter", "meta.parameter", "variable.parameter.function", "variable.parameter.function.lua", "meta.function.parameters variable", "variable.parameter.function.language.python", "entity.name.variable.parameter"], p.orchid, "italic");
r("Function arguments (named)", ["variable.parameter.function-call", "entity.name.variable.parameter.cs", "meta.function-call.arguments variable.parameter"], p.orchid);

// --- classes, types, namespaces
r("Classes & interfaces", ["entity.name.type.class", "entity.name.class", "entity.other.inherited-class", "entity.name.type.interface", "entity.name.type.struct", "entity.name.type.enum", "entity.name.type.record", "support.class", "entity.name.type.module", "storage.type.class.cs entity.name.type", "entity.name.type.class.php", "support.class.php"], p.amber);
r("Types & primitives", ["entity.name.type", "support.type", "support.type.primitive", "storage.type.primitive", "storage.type.built-in", "storage.type.cs", "storage.type.numeric.go", "keyword.type", "entity.name.type.alias", "entity.name.type.parameter", "meta.type.annotation entity.name.type", "storage.type.java", "support.type.builtin.python", "keyword.other.type.php", "storage.type.sql"], p.cyan);
r("Primitive keywords in C-family", ["storage.type.built-in.primitive.c", "storage.type.built-in.primitive.cpp", "storage.type.built-in.c", "storage.type.built-in.cpp", "keyword.type.cs", "keyword.type.string.cs", "keyword.type.int.cs", "keyword.type.bool.cs", "keyword.type.void.cs"], p.cyan);
r("Namespaces & modules", ["entity.name.namespace", "entity.name.module", "entity.name.package", "support.other.namespace", "entity.name.type.namespace", "meta.import variable.other.readwrite.alias", "variable.other.namespace", "entity.name.scope-resolution", "support.namespace.php", "storage.modifier.import.java", "storage.modifier.package.java", "entity.name.namespace.cs", "variable.other.module"], p.amber);
r("Imported bindings", ["meta.import variable.other.readwrite", "meta.export variable.other.readwrite", "meta.import.python variable", "entity.name.import.go"], p.fg);

// --- language variables
r("this / self / super", ["variable.language.this", "variable.language.self", "variable.language.super", "variable.language.special.self.python", "variable.parameter.function.language.special.self.python", "variable.language.self.lua", "variable.language.this.php", "keyword.other.this.cs", "keyword.other.base.cs", "variable.language.this.cpp"], p.rose, "italic");
r("Other language variables", ["variable.language", "support.variable", "support.variable.magic.python", "variable.language.arguments"], p.rose);

// --- properties
r("Properties & object keys", ["variable.other.property", "variable.other.object.property", "meta.object-literal.key", "meta.object-literal.key string", "support.type.property-name", "variable.other.member", "entity.name.variable.field", "entity.name.variable.property", "variable.other.table.property.lua", "entity.other.attribute.lua", "variable.other.property.lua", "meta.property.object", "entity.name.type.property", "variable.other.field"], p.teal);
r("Object (receiver) names", ["variable.other.object", "variable.other.class"], p.peach);
r("Constants declared with const", ["variable.other.constant"], p.peach);

// --- literals
r("Strings", ["string", "string.quoted", "string.template", "string.unquoted", "string.interpolated", "string.other.link", "markup.inline.raw.string"], p.green);
r("String punctuation", ["punctuation.definition.string", "punctuation.definition.string.begin", "punctuation.definition.string.end"], a(p.green, 0.75));
r("Template expression delimiters", ["punctuation.definition.template-expression", "punctuation.section.embedded", "punctuation.section.interpolation", "meta.embedded punctuation.section", "punctuation.definition.interpolation"], p.violet);
r("Template expression body", ["meta.template.expression", "meta.embedded.line", "meta.interpolation"], p.fg);
r("Escapes & placeholders", ["constant.character.escape", "constant.character.format.placeholder", "constant.other.placeholder", "constant.character.string.escape", "string.regexp constant.character.escape"], p.cyan);
r("Regular expressions", ["string.regexp", "string.regexp.js", "string.regexp.ts"], p.peach);
r("Regex groups & quantifiers", ["string.regexp keyword.operator", "string.regexp punctuation.definition.group", "string.regexp constant.other.character-class", "keyword.operator.quantifier.regexp", "punctuation.definition.character-class.regexp"], p.cyan);
r("Numbers", ["constant.numeric", "constant.numeric.integer", "constant.numeric.float", "constant.numeric.hex", "keyword.other.unit", "constant.other.color"], p.number);
r("Booleans, null, language constants", ["constant.language", "constant.language.boolean", "constant.language.null", "constant.language.undefined", "constant.language.nil.lua", "constant.language.python", "support.constant"], p.peach);
r("Boolean true (green)", ["constant.language.boolean.true", "constant.language.true", "constant.language.boolean.true.lua", "constant.language.boolean.true.json", "constant.language.boolean.true.python", "constant.language.boolean.true.sql"], "#55b66e");
r("Boolean false (red)", ["constant.language.boolean.false", "constant.language.false", "constant.language.boolean.false.lua", "constant.language.boolean.false.json", "constant.language.boolean.false.python", "constant.language.boolean.false.sql"], "#b65555");
r("Assignment and comparison (grey)", ["keyword.operator.assignment", "keyword.operator.assignment.lua", "keyword.operator.comparison", "keyword.operator.relational", "keyword.operator.comparison.lua"], "#b4b4b4");
r("Named constants & enum members", ["constant.other", "constant.other.caps.python", "variable.other.enummember", "variable.other.constant.enum", "entity.name.constant", "constant.other.php", "variable.other.constant.object", "entity.name.variable.enum-member", "constant.character"], p.peach);

// --- HTML / XML / JSX
r("HTML & XML tags", ["entity.name.tag"], p.violet);
r("HTML text content", ["text.html.basic", "text.html.derivative"], "#e6e6e6");
r("JSX / TSX components", ["support.class.component", "entity.name.tag.tsx support.class.component", "entity.name.tag.jsx support.class.component", "support.class.component.tsx", "support.class.component.jsx", "entity.name.tag.vue support.class.component"], p.amber);
r("Tag punctuation", ["punctuation.definition.tag", "punctuation.definition.tag.begin", "punctuation.definition.tag.end", "punctuation.definition.tag.html"], p.punct);
r("Tag attributes", ["entity.other.attribute-name", "meta.attribute entity.other.attribute-name", "entity.other.attribute-name.html", "entity.other.attribute-name.jsx", "entity.other.attribute-name.tsx", "entity.other.attribute-name.localname"], p.teal);
r("HTML entities", ["constant.character.entity", "punctuation.definition.entity"], p.peach);
r("DOCTYPE", ["meta.tag.sgml.doctype", "entity.name.tag.doctype", "meta.tag.sgml.doctype entity.name.tag", "meta.tag.sgml.doctype entity.other.attribute-name", "meta.tag.sgml.doctype punctuation.definition.tag"], p.fgMuted);

// --- CSS / SCSS / LESS
r("CSS tag selectors", ["entity.name.tag.css", "entity.name.tag.scss", "entity.name.tag.less", "entity.name.tag.reference", "entity.name.tag.wildcard"], p.violet);
r("CSS class selectors", ["entity.other.attribute-name.class", "entity.other.attribute-name.class.css", "entity.other.attribute-name.parent-selector"], p.orchid);
r("CSS id selectors", ["entity.other.attribute-name.id", "entity.other.attribute-name.id.css"], p.orchid);
r("CSS pseudo selectors", ["entity.other.attribute-name.pseudo-class", "entity.other.attribute-name.pseudo-element", "entity.other.attribute-name.pseudo-class.css", "entity.other.attribute-name.pseudo-element.css"], p.cyan, "italic");
r("CSS attribute selectors", ["meta.attribute-selector entity.other.attribute-name"], p.orchid);
r("CSS selector dots & hashes", ["entity.other.attribute-name.class punctuation.definition.entity", "entity.other.attribute-name.id punctuation.definition.entity", "punctuation.definition.entity.css", "punctuation.definition.entity.scss", "punctuation.definition.entity.less"], p.punct);
r("CSS properties", ["support.type.property-name.css", "support.type.property-name.media.css", "support.type.property-name.media", "support.type.property-name.scss", "support.type.property-name.less", "support.type.vendored.property-name", "meta.property-name"], "#e6e6e6");
r("CSS colons", ["punctuation.separator.key-value.css", "punctuation.separator.key-value.scss", "punctuation.separator.key-value.less", "source.css.styled punctuation.separator.key-value"], p.punct);
r("CSS values & keywords", ["support.constant.property-value", "support.constant.font-name", "support.constant.color", "support.constant.media", "support.constant.vendored.property-value", "meta.property-value support.constant", "keyword.other.important"], p.green);
r("CSS units", ["keyword.other.unit.css", "keyword.other.unit.scss", "keyword.other.unit.less"], p.number);
r("CSS functions", ["support.function.misc.css", "support.function.transform.css", "support.function.gradient.css", "support.function.calc.css", "support.function.var.css", "support.function.url.css", "support.function.color.css"], p.blue);
r("CSS at-rules", ["keyword.control.at-rule", "keyword.control.at-rule.media", "keyword.control.at-rule.import", "keyword.control.at-rule.include.scss", "keyword.control.at-rule.mixin.scss", "punctuation.definition.keyword.css"], p.violet);
r("CSS / SCSS variables", ["variable.css", "variable.scss", "variable.other.less", "variable.argument.css", "support.type.custom-property", "variable.parameter.mixin.scss", "variable.other.custom-property.css"], p.variable);
r("SCSS mixins & placeholders", ["entity.name.function.scss", "entity.other.attribute-name.placeholder.scss", "entity.name.function.mixin.less"], p.blue);

// --- JSON (nested key colours for scannability)
r("JSON keys", ["support.type.property-name.json", "support.type.property-name.jsonc", "source.json meta.structure.dictionary.json support.type.property-name.json"], "#e6e6e6");
r("JSON keys level 2", ["source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json"], "#e6e6e6");
r("JSON keys level 3", ["source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json"], "#e6e6e6");
r("JSON keys level 4+", ["source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json"], "#e6e6e6");
r("JSON key quotes", ["punctuation.support.type.property-name.begin.json", "punctuation.support.type.property-name.end.json", "punctuation.support.type.property-name.begin.jsonc", "punctuation.support.type.property-name.end.jsonc"], "#e6e6e6");
r("JSON values", ["string.quoted.double.json", "string.quoted.double.jsonc"], p.green);
r("JSON constants", ["constant.language.json", "constant.language.jsonc"], p.peach);
r("JSON numbers", ["constant.numeric.json", "constant.numeric.jsonc"], p.number);

// --- YAML / TOML / INI
r("YAML keys", ["entity.name.tag.yaml", "support.type.property-name.toml", "keyword.key.toml", "entity.name.tag.toml", "keyword.other.definition.ini"], p.teal);
r("YAML anchors & aliases", ["entity.name.type.anchor.yaml", "variable.other.alias.yaml", "punctuation.definition.anchor.yaml", "punctuation.definition.alias.yaml"], p.amber);
r("YAML tags & directives", ["storage.type.tag-handle.yaml", "keyword.other.directive.yaml"], p.violet);
r("TOML tables", ["support.type.property-name.table.toml", "entity.other.attribute-name.table.toml", "entity.name.section.group-title.ini"], p.amber);

// --- Lua specifics
r("Lua: table constructor keys", ["meta.table.lua entity.other.attribute.lua", "meta.table.lua variable.other.lua"], p.teal);
r("Lua: method call after colon", ["entity.name.function.method.lua", "meta.method.lua entity.name.function"], p.blue);
r("Lua: attributes <const> <close>", ["storage.type.attribute.lua"], p.violet, "italic");
r("Lua: goto labels", ["string.tag.lua", "punctuation.section.embedded.begin.lua"], p.amber);

// --- Python specifics
r("Python: magic dunder methods", ["support.function.magic.python", "entity.name.function.magic.python"], p.cyan);
r("Python: f-string braces", ["constant.character.format.placeholder.other.python", "storage.type.format.python"], p.violet);
r("Python: type hints", ["meta.function.parameters.python meta.typehint", "support.type.python"], p.cyan);
r("Python: string prefixes", ["storage.type.string.python"], p.violet);

// --- PHP specifics
r("PHP: variables", ["variable.other.php", "variable.other.global.php", "punctuation.definition.variable.php"], p.variable);
r("PHP: object properties", ["variable.other.property.php"], p.teal);
r("PHP: tags", ["punctuation.section.embedded.begin.php", "punctuation.section.embedded.end.php"], p.violet);

// --- SQL specifics
r("SQL: keywords", ["keyword.other.DML.sql", "keyword.other.DDL.create.II.sql", "keyword.other.create.sql", "keyword.other.order.sql", "keyword.other.alias.sql", "keyword.other.data-integrity.sql"], p.violet);
r("SQL: functions", ["support.function.aggregate.sql", "support.function.scalar.sql", "support.function.string.sql"], p.cyan);
r("SQL: table & column names", ["constant.other.table-name.sql", "constant.other.database-name.sql", "entity.name.function.sql"], p.amber);
r("SQL: variables", ["text.variable.sql", "variable.other.sql"], p.orchid);

// --- Shell specifics
r("Shell: commands", ["entity.name.command.shell", "support.function.builtin.shell", "entity.name.function.call.shell"], p.blue);
r("Shell: variables", ["variable.other.normal.shell", "variable.other.special.shell", "variable.other.positional.shell", "variable.other.bracket.shell", "punctuation.definition.variable.shell", "variable.other.assignment.shell"], p.orchid);
r("Shell: options & flags", ["constant.other.option", "string.unquoted.argument.shell constant.other.option"], p.cyan);
r("Shell: arguments", ["string.unquoted.argument.shell"], p.fg);
r("PowerShell: variables", ["variable.other.readwrite.powershell", "punctuation.definition.variable.powershell", "support.variable.automatic.powershell"], p.orchid);

// --- C / C++ / C#
r("C/C++: preprocessor", ["keyword.control.directive.include", "keyword.control.directive.define", "keyword.control.directive.conditional", "meta.preprocessor keyword", "punctuation.definition.directive", "keyword.preprocessor.cs"], p.violet, "italic");
r("C/C++: macros", ["entity.name.function.preprocessor", "meta.preprocessor.macro entity.name", "variable.other.macro"], p.peach);
r("C/C++: include paths", ["string.quoted.other.lt-gt.include", "meta.preprocessor.include string"], p.green);
r("C/C++: scope resolution", ["punctuation.separator.namespace.access", "punctuation.separator.scope-resolution"], p.punct);
r("C/C++: pointer & reference", ["storage.modifier.pointer", "storage.modifier.reference", "keyword.operator.arrow"], p.sky);
r("C#: properties & fields", ["entity.name.variable.property.cs", "entity.name.variable.field.cs", "variable.other.object.property.cs"], p.teal);
r("C#: local & member access", ["variable.other.readwrite.cs", "entity.name.variable.local.cs"], p.variable);

// --- Markdown
r("Markdown: headings", ["markup.heading", "entity.name.section.markdown", "markup.heading.setext"], p.blue, "bold");
r("Markdown: heading level 1", ["heading.1.markdown entity.name.section.markdown", "markup.heading.markdown.1"], p.violet, "bold");
r("Markdown: heading level 3+", ["heading.3.markdown entity.name.section.markdown", "heading.4.markdown entity.name.section.markdown", "heading.5.markdown entity.name.section.markdown", "heading.6.markdown entity.name.section.markdown"], p.teal, "bold");
r("Markdown: heading punctuation", ["punctuation.definition.heading.markdown"], p.fgDim);
r("Markdown: bold", ["markup.bold", "punctuation.definition.bold"], p.peach, "bold");
r("Markdown: italic", ["markup.italic", "punctuation.definition.italic"], p.orchid, "italic");
r("Markdown: strikethrough", ["markup.strikethrough"], p.fgDim, "strikethrough");
r("Markdown: inline code", ["markup.inline.raw", "markup.inline.raw.string.markdown", "markup.raw.monospace"], p.teal);
r("Markdown: code fences", ["markup.fenced_code.block", "punctuation.definition.markdown", "fenced_code.block.language"], p.fgDim);
r("Markdown: link text", ["string.other.link.title.markdown", "string.other.link.description.markdown", "markup.link"], p.blue);
r("Markdown: link URL", ["markup.underline.link", "markup.underline.link.image", "constant.other.reference.link.markdown"], p.cyan, "underline");
r("Markdown: quote", ["markup.quote", "punctuation.definition.quote.begin.markdown"], p.fgMuted, "italic");
r("Markdown: list markers", ["punctuation.definition.list.begin.markdown", "beginning.punctuation.definition.list.markdown", "markup.list.numbered punctuation.definition.list"], p.violet);
r("Markdown: separator", ["meta.separator.markdown", "punctuation.separator.table.markdown"], p.fgFaint);
r("Markdown: front matter", ["meta.embedded.block.frontmatter", "punctuation.definition.tag.frontmatter"], p.fgMuted);

// --- diff / git
r("Diff: inserted", ["markup.inserted", "meta.diff.header.to-file", "punctuation.definition.inserted"], p.green);
r("Diff: deleted", ["markup.deleted", "meta.diff.header.from-file", "punctuation.definition.deleted"], p.violet);
r("Diff: changed", ["markup.changed", "punctuation.definition.changed"], p.blue);
r("Diff: header & range", ["meta.diff.range", "meta.diff.header", "meta.separator.diff"], p.violet);
r("Git commit: summary overflow", ["invalid.deprecated.line-too-long.git-commit"], p.amber);

// --- logs, misc
r("Log levels: error", ["log.error", "markup.error"], p.violet);
r("Log levels: warning", ["log.warning", "markup.warning"], p.amber);
r("Log levels: info", ["log.info", "markup.info"], p.cyan);
r("Log levels: debug", ["log.debug"], p.fgDim);
r("Emphasis (generic)", ["emphasis"], undefined, "italic");
r("Strong (generic)", ["strong"], undefined, "bold");

// ---------------------------------------------------------------- semantic
const semantic = {
  namespace: p.amber,
  class: p.amber,
  "class.defaultLibrary": { foreground: p.amber, italic: true },
  struct: p.amber,
  interface: p.amber,
  enum: p.amber,
  enumMember: p.peach,
  type: p.cyan,
  "type.defaultLibrary": p.cyan,
  typeParameter: { foreground: p.cyan, italic: true },
  function: p.blue,
  "function.defaultLibrary": { foreground: p.cyan },
  method: p.blue,
  "method.defaultLibrary": { foreground: p.cyan },
  macro: p.peach,
  decorator: { foreground: p.blue, italic: true },
  "function.declaration": { foreground: p.blue },
  "method.declaration": { foreground: p.blue },
  parameter: { foreground: p.orchid, italic: true },
  "parameter.declaration": { foreground: p.orchid, italic: true },
  variable: p.variable,
  "variable.readonly": p.peach,
  "variable.defaultLibrary": p.rose,
  "variable.readonly.defaultLibrary": p.peach,
  "variable.global": p.variable,
  "variable.static": p.variable,
  property: p.teal,
  "property.readonly": p.teal,
  "property.defaultLibrary": p.teal,
  "property.static": p.teal,
  event: p.rose,
  label: p.amber,
  keyword: p.violet,
  modifier: p.violet,
  operator: p.sky,
  string: p.green,
  number: p.number,
  regexp: p.peach,
  comment: { foreground: p.comment, italic: true },
  selfKeyword: { foreground: p.rose, italic: true },
  selfParameter: { foreground: p.rose, italic: true },
  "*.deprecated": { strikethrough: true },
  // Lua (LuaLS)
  "variable.global:lua": p.rose,
  "function.global:lua": p.blue,
  "property:lua": p.teal,
  "method:lua": p.blue,
  "parameter:lua": { foreground: p.orchid, italic: true },
  "parameter.declaration:lua": { foreground: p.orchid, italic: true },
  // Python (Pylance)
  "variable.readonly:python": p.peach,
  "module:python": p.amber,
  "builtinConstant:python": p.peach,
  // C/C++ (cpptools / clangd)
  "operatorOverload": p.blue,
  "memberOperatorOverload": p.blue,
  "newOperator": p.violet,
  // Rust/clangd style extras that are harmless elsewhere
  lifetime: { foreground: p.orchid, italic: true },
  "builtinType": p.cyan,
};

// ---------------------------------------------------------------- soften code colours
// Every syntax colour is blended a little into the editor background, as if it
// were drawn at 88% opacity, so the code sits softer on the black.
const CODE_OPACITY = 0.88;
const softenSoft = (hex) => {
  if (typeof hex !== "string" || !/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(hex)) return hex;
  const bg = p.bg2, mix = (i) => Math.round(parseInt(hex.substr(i, 2), 16) * CODE_OPACITY + parseInt(bg.substr(i, 2), 16) * (1 - CODE_OPACITY));
  return "#" + [1, 3, 5].map((i) => mix(i).toString(16).padStart(2, "0")).join("") + hex.slice(7);
};
// Vivid keeps its colours exactly as given.
const soften = FULL ? (hex) => hex : softenSoft;
if (FULL) for (const rule of rules) {
  if (rule.name === "Boolean true (green)") rule.settings.foreground = "#4ade80";
  if (rule.name === "Boolean false (red)") rule.settings.foreground = "#f25555";
}
for (const rule of rules) if (rule.settings.foreground) rule.settings.foreground = soften(rule.settings.foreground);
// Colours the user picked as exact values stay as given.
// All variants: tag attributes use a lighter blue.
for (const rule of rules) if (rule.name === "Tag attributes") rule.settings.foreground = "#74a1ff";
// Black: CSS property names and JSON keys use the property colour, CSS values their own colour.
if (VARIANT === "black") for (const rule of rules) {
  if (/^(CSS properties|JSON key)/.test(rule.name)) rule.settings.foreground = p.teal;
  if (rule.name === "CSS values & keywords") rule.settings.foreground = p.cyan;
}
const EXACT = new Set(["CSS colons"]);
for (const rule of rules) if (EXACT.has(rule.name)) rule.settings.foreground = p.punct;
for (const k of Object.keys(semantic)) {
  const v = semantic[k];
  if (typeof v === "string") semantic[k] = soften(v);
  else if (v && v.foreground) v.foreground = soften(v.foreground);
}
c["editor.foreground"] = soften(c["editor.foreground"]);
for (let i = 1; i <= 6; i++) c[`editorBracketHighlight.foreground${i}`] = soften(c[`editorBracketHighlight.foreground${i}`]);

const theme = {
  $schema: "vscode://schemas/color-theme",
  name: { soft: "Uzenix Soft", vivid: "Uzenix Vivid", black: "Uzenix Black" }[VARIANT],
  type: "dark",
  semanticHighlighting: true,
  colors: c,
  tokenColors: rules,
  semanticTokenColors: semantic,
};

// ---------------------------------------------------------------- checks
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const cr = (f, b) => {
  const [l1, l2] = [lum(f), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
const report = [];
for (const k of ["variable", "number", "fg", "fgBright", "fgMuted", "fgDim", "comment", "punct", "violet", "blue", "cyan", "teal", "green", "amber", "peach", "rose", "orchid", "sky"]) {
  report.push(`${k.padEnd(10)} ${p[k]}  editor ${cr(p[k], p.bg2).toFixed(2)}  sidebar ${cr(p[k], p.bg1).toFixed(2)}  line ${cr(p[k], p.line).toFixed(2)}`);
}
report.push(`button     ${cr("#f0f0f0", "#161615").toFixed(2)}`);
report.push(`badge      ${cr(p.bg0, p.accent).toFixed(2)}`);
report.push(`statusbar  ${cr(p.fgMuted, p.bg0).toFixed(2)}`);
report.push(`tab inact  ${cr(p.fgDim, p.bg1).toFixed(2)}`);
report.push(`lineno     ${cr("#58585b", p.bg2).toFixed(2)} (active ${cr(p.fgMuted, p.bg2).toFixed(2)})`);

// sanity: every colour value is a valid hex
const hexRe = /^#([0-9a-f]{6}|[0-9a-f]{8})$/i;
const bad = Object.entries(c).filter(([, v]) => !hexRe.test(v));
rules.forEach((x) => x.settings.foreground && !hexRe.test(x.settings.foreground) && bad.push([x.name, x.settings.foreground]));
// duplicate scope detection (same exact scope string in two rules)
const seen = new Map();
const dups = [];
rules.forEach((x) => x.scope.forEach((s) => { if (seen.has(s)) dups.push(`${s}: "${seen.get(s)}" & "${x.name}"`); else seen.set(s, x.name); }));

console.log(report.join("\n"));
console.log(`\nworkbench keys: ${Object.keys(c).length}, token rules: ${rules.length}, semantic: ${Object.keys(semantic).length}`);
console.log(`bad colours: ${bad.length ? JSON.stringify(bad) : "none"}`);
console.log(`duplicate scopes:\n${dups.length ? dups.join("\n") : "none"}`);

if (bad.length || dups.length) {
  console.error("Build failed: fix the problems above.");
  process.exit(1);
}

{
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(theme, null, 2) + "\n");
  console.log(`wrote ${out}`);
}
