"use strict";
// Uzenix ships a tiny semantic-token provider for Lua so that function parameters
// keep the parameter colour everywhere in the function body, not only where declared.
// It only reports positions; when another Lua extension provides semantic tokens,
// VS Code uses that one instead.

const vscode = require("vscode");
const { findParameterUses } = require("./lua-params");

const legend = new vscode.SemanticTokensLegend(["parameter"], ["declaration"]);

function activate(context) {
  const provider = {
    provideDocumentSemanticTokens(document) {
      const builder = new vscode.SemanticTokensBuilder(legend);
      for (const u of findParameterUses(document.getText())) {
        builder.push(u.line, u.col, u.len, 0, u.declaration ? 1 : 0);
      }
      return builder.build();
    },
  };
  context.subscriptions.push(
    vscode.languages.registerDocumentSemanticTokensProvider({ language: "lua" }, provider, legend)
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
