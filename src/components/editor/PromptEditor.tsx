"use client";

import {
  useCallback,
  useEffect,
  useRef,
  KeyboardEvent,
  ChangeEvent,
} from "react";
import { SyntaxHighlighter } from "./SyntaxHighlighter";

interface PromptEditorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  label?: string;
  placeholder?: string;
  id?: string;
}

export function PromptEditor({
  value,
  onChange,
  error,
  label = "Содержимое промпта",
  placeholder = "Введите текст промпта...",
  id = "prompt-content",
}: PromptEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  const syncScroll = useCallback(() => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  }, []);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.addEventListener("scroll", syncScroll);
    return () => textarea.removeEventListener("scroll", syncScroll);
  }, [syncScroll]);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const newValue = value.slice(0, start) + "  " + value.slice(end);
      onChange(newValue);

      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2;
          textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
        <span className="text-red-500 ml-1" aria-hidden="true">*</span>
      </label>

      <div
        className={`relative rounded-lg border overflow-hidden ${
          error ? "border-red-500" : "border-gray-300"
        } focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500`}
      >
        <div
          ref={highlightRef}
          className="pointer-events-none absolute inset-0 overflow-auto p-3"
          aria-hidden="true"
        >
          <SyntaxHighlighter text={value || placeholder} />
        </div>

        <textarea
          ref={textareaRef}
          id={id}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onScroll={syncScroll}
          placeholder={placeholder}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : `${id}-hint`}
          spellCheck={false}
          className="relative w-full min-h-[200px] resize-y bg-transparent p-3 font-mono text-sm leading-relaxed text-transparent caret-gray-900 focus:outline-none"
          style={{ WebkitTextFillColor: "transparent" }}
        />
      </div>

      <p id={`${id}-hint`} className="text-xs text-gray-500">
        Поддерживается подсветка: ## заголовки, {"{{var}}"}, {"<tag>"}, →, —, CAPS, JSON, +++Format
      </p>

      {error && (
        <p id={`${id}-error`} className="text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
