"use strict";
// Finds every use of a function parameter inside its function body in Lua source.
// TextMate grammars only see the parameter where it is declared; this scanner follows
// Lua's block structure so `cb` in `type(cb)` or `cb(not completed)` is known to be the
// parameter `cb`. It returns positions only; colouring is left to the theme.

const KEYWORDS = new Set([
  "and", "break", "do", "else", "elseif", "end", "false", "for", "function", "goto", "if",
  "in", "local", "nil", "not", "or", "repeat", "return", "then", "true", "until", "while",
]);

function tokenize(src) {
  const toks = [];
  let i = 0, line = 0, col = 0;
  const n = src.length;
  const adv = (k) => {
    for (let j = 0; j < k; j++) {
      if (src[i] === "\n") { line++; col = 0; } else { col++; }
      i++;
    }
  };
  const longBracket = (at) => {
    // returns level if src[at] starts "[" "="* "[", else -1
    if (src[at] !== "[") return -1;
    let j = at + 1, lvl = 0;
    while (src[j] === "=") { lvl++; j++; }
    return src[j] === "[" ? lvl : -1;
  };
  const skipLong = (lvl) => {
    const close = "]" + "=".repeat(lvl) + "]";
    const end = src.indexOf(close, i);
    adv((end < 0 ? n : end + close.length) - i);
  };
  while (i < n) {
    const c = src[i];
    if (c === " " || c === "\t" || c === "\r" || c === "\n" || c === "\f" || c === "\v") { adv(1); continue; }
    if (c === "-" && src[i + 1] === "-") {
      adv(2);
      const lvl = longBracket(i);
      if (lvl >= 0) { skipLong(lvl); continue; }
      while (i < n && src[i] !== "\n") adv(1);
      continue;
    }
    if (c === "'" || c === '"') {
      adv(1);
      while (i < n && src[i] !== c && src[i] !== "\n") { if (src[i] === "\\") adv(1); adv(1); }
      adv(1);
      toks.push({ t: "str" });
      continue;
    }
    if (c === "[") {
      const lvl = longBracket(i);
      if (lvl >= 0) { skipLong(lvl); toks.push({ t: "str" }); continue; }
    }
    if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(src[i + 1] || ""))) {
      while (i < n && /[0-9a-zA-Z_.]/.test(src[i])) {
        if ((src[i] === "e" || src[i] === "E" || src[i] === "p" || src[i] === "P") && (src[i + 1] === "+" || src[i + 1] === "-")) adv(1);
        adv(1);
      }
      toks.push({ t: "num" });
      continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      const sl = line, sc = col, s = i;
      while (i < n && /[A-Za-z0-9_]/.test(src[i])) adv(1);
      const v = src.slice(s, i);
      toks.push({ t: KEYWORDS.has(v) ? "kw" : "name", v, line: sl, col: sc });
      continue;
    }
    const three = src.substr(i, 3), two = src.substr(i, 2);
    if (three === "...") { toks.push({ t: "sym", v: "..." }); adv(3); continue; }
    if (["..", "::", "==", "~=", "<=", ">=", "//", "<<", ">>"].includes(two)) { toks.push({ t: "sym", v: two }); adv(2); continue; }
    toks.push({ t: "sym", v: c });
    adv(1);
  }
  return toks;
}

function findParameterUses(src) {
  const toks = tokenize(src);
  const out = [];
  const frames = [{ params: new Set(), shadow: new Set(), brace: 0 }];
  let pendingShadow = null; // loop variables, added to the frame opened by the next `do`
  const top = () => frames[frames.length - 1];
  const isParam = (name) => {
    for (let k = frames.length - 1; k >= 0; k--) {
      if (frames[k].shadow.has(name)) return false;
      if (frames[k].params.has(name)) return true;
    }
    return false;
  };
  const at = (k) => toks[k] || { t: "eof" };

  for (let k = 0; k < toks.length; k++) {
    const tk = toks[k];
    if (tk.t === "kw") {
      switch (tk.v) {
        case "function": {
          // skip the optional name chain: a.b.c:d
          let j = k + 1;
          if (at(j).t === "name") {
            j++;
            while (at(j).t === "sym" && (at(j).v === "." || at(j).v === ":") && at(j + 1).t === "name") j += 2;
          }
          const params = new Set();
          if (at(j).t === "sym" && at(j).v === "(") {
            j++;
            while (j < toks.length && !(at(j).t === "sym" && at(j).v === ")")) {
              if (at(j).t === "name") {
                params.add(at(j).v);
                out.push({ line: at(j).line, col: at(j).col, len: at(j).v.length, declaration: true });
              }
              j++;
            }
          }
          frames.push({ params, shadow: new Set(), brace: 0 });
          k = j; // continue after ")"
          break;
        }
        case "local": {
          if (at(k + 1).t === "kw" && at(k + 1).v === "function") {
            if (at(k + 2).t === "name") top().shadow.add(at(k + 2).v);
            break;
          }
          let j = k + 1;
          while (at(j).t === "name") {
            top().shadow.add(at(j).v);
            j++;
            if (at(j).t === "sym" && at(j).v === "<") j += 3; // <const> / <close>
            if (at(j).t === "sym" && at(j).v === ",") j++; else break;
          }
          k = j - 1;
          break;
        }
        case "for": {
          pendingShadow = [];
          let j = k + 1;
          while (at(j).t === "name" || (at(j).t === "sym" && at(j).v === ",")) {
            if (at(j).t === "name") pendingShadow.push(at(j).v);
            j++;
          }
          k = j - 1;
          break;
        }
        case "do":
          frames.push({ params: new Set(), shadow: new Set(pendingShadow || []), brace: 0 });
          pendingShadow = null;
          break;
        case "if":
        case "repeat":
          frames.push({ params: new Set(), shadow: new Set(), brace: 0 });
          break;
        case "end":
        case "until":
          if (frames.length > 1) frames.pop();
          break;
        default:
          break;
      }
      continue;
    }
    if (tk.t === "sym") {
      if (tk.v === "{") top().brace++;
      else if (tk.v === "}" && top().brace > 0) top().brace--;
      continue;
    }
    if (tk.t !== "name") continue;
    const prev = at(k - 1), next = at(k + 1);
    if (prev.t === "sym" && (prev.v === "." || prev.v === ":" || prev.v === "::")) continue; // field or method name
    if (prev.t === "kw" && prev.v === "goto") continue;
    if (top().brace > 0 && next.t === "sym" && next.v === "=" && prev.t === "sym" && (prev.v === "{" || prev.v === "," || prev.v === ";")) continue; // table key
    if (isParam(tk.v)) out.push({ line: tk.line, col: tk.col, len: tk.v.length, declaration: false });
  }
  return out;
}

module.exports = { findParameterUses, tokenize };
