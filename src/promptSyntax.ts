export function highlightPrompt(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/(\{\{.*?\}\})/g, '<mark>$1</mark>').replace(/(^##.*$)/gm, '<strong>$1</strong>').replace(/(\+\+\+\w+)/g, '<i>$1</i>').replace(/(“.*?”)/g, '<b>$1</b>').replace(/(\b[A-Z][A-Z_ -]{2,}\b)/g, '<u>$1</u>')
}
