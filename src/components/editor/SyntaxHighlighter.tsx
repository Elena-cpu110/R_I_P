"use client";

import { useMemo } from "react";
import { tokenize } from "@/lib/syntax/tokens";
import { highlightTokens } from "@/lib/syntax/highlighter";

interface SyntaxHighlighterProps {
  text: string;
  className?: string;
}

export function SyntaxHighlighter({ text, className = "" }: SyntaxHighlighterProps) {
  const html = useMemo(() => {
    const tokens = tokenize(text);
    return highlightTokens(tokens);
  }, [text]);

  return (
    <pre
      className={`syntax-highlight whitespace-pre-wrap break-words font-mono text-sm leading-relaxed ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: html || "&nbsp;" }}
    />
  );
}
