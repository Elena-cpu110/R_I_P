import { describe, expect, it } from 'vitest'
import { starterPrompt } from './App'
import { highlightPrompt } from './promptSyntax'

describe('prompt editor syntax', () => {
  it('highlights supported prompt tokens', () => {
    const output = highlightPrompt(starterPrompt)
    expect(output).toContain('<strong>## Product brief</strong>')
    expect(output).toContain('<mark>{{context}}</mark>')
    expect(output).toContain('<i>+++Format</i>')
  })

  it('escapes HTML before applying syntax markup', () => {
    const output = highlightPrompt('<tag> {{name}}')
    expect(output).toContain('&lt;tag&gt;')
    expect(output).toContain('<mark>{{name}}</mark>')
  })
})
