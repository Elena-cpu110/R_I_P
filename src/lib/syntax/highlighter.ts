import { Token, TokenType } from "./tokens";

export const TOKEN_CLASSES: Record<TokenType, string> = {
  heading: "syntax-heading",
  separator: "syntax-separator",
  arrow: "syntax-arrow",
  "xml-tag": "syntax-xml",
  variable: "syntax-variable",
  caps: "syntax-caps",
  metaglyph: "syntax-metaglyph",
  "inline-code": "syntax-code",
  json: "syntax-json",
  decorator: "syntax-decorator",
  text: "syntax-text",
};

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function highlightTokens(tokens: Token[]): string {
  return tokens
    .map((token) => {
      const className = TOKEN_CLASSES[token.type];
      const escaped = escapeHtml(token.value);
      if (token.type === "text") return escaped;
      return `<span class="${className}">${escaped}</span>`;
    })
    .join("");
}
