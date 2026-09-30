export type TokenType =
  | "heading"
  | "separator"
  | "arrow"
  | "xml-tag"
  | "variable"
  | "caps"
  | "metaglyph"
  | "inline-code"
  | "json"
  | "decorator"
  | "text";

export interface Token {
  type: TokenType;
  value: string;
}

const PATTERNS: { type: TokenType; regex: RegExp }[] = [
  { type: "heading", regex: /^## .+$/m },
  { type: "decorator", regex: /^\+\+\+.+$/m },
  { type: "variable", regex: /\{\{[^}]+\}\}/g },
  { type: "xml-tag", regex: /<\/?[\w-]+>/g },
  { type: "json", regex: /"[\w-]+"\s*:\s*"[^"]*"/g },
  { type: "inline-code", regex: /`[^`]+`/g },
  { type: "metaglyph", regex: /[∈∩∪¬⊕]/g },
  { type: "arrow", regex: /→/g },
  { type: "separator", regex: /—/g },
  { type: "caps", regex: /\b[A-ZА-ЯЁ]{2,}\b/g },
];

export function tokenize(text: string): Token[] {
  if (!text) return [];

  const tokens: Token[] = [];
  const matched: boolean[] = new Array(text.length).fill(false);

  for (const { type, regex } of PATTERNS) {
    const flags = regex.flags.includes("g") ? regex.flags : `${regex.flags}g`;
    const globalRegex = new RegExp(regex.source, flags);
    let match: RegExpExecArray | null;

    while ((match = globalRegex.exec(text)) !== null) {
      const start = match.index;
      const end = start + match[0].length;
      const overlaps = matched.slice(start, end).some(Boolean);

      if (!overlaps) {
        for (let i = start; i < end; i++) matched[i] = true;
        tokens.push({ type, value: match[0] });
      }
    }
  }

  tokens.sort((a, b) => text.indexOf(a.value) - text.indexOf(b.value));

  const result: Token[] = [];
  let lastIndex = 0;

  for (const token of tokens) {
    const index = text.indexOf(token.value, lastIndex);
    if (index === -1) continue;

    if (index > lastIndex) {
      result.push({ type: "text", value: text.slice(lastIndex, index) });
    }

    result.push(token);
    lastIndex = index + token.value.length;
  }

  if (lastIndex < text.length) {
    result.push({ type: "text", value: text.slice(lastIndex) });
  }

  return result;
}
