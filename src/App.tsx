import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'
import { highlightPrompt } from './promptSyntax'

type Section = 'overview' | 'library' | 'editor' | 'saved'
type PromptTemplate = { title: string; description: string; content: string; tags: string[] }

export const starterPrompt = `## Product brief

You are a product strategist. Turn the context below into a clear product brief.

Context: {{context}}
Audience: {{audience}}

—

+++Format
Return a JSON object with “summary”: “value” and “next_steps”: [“action”].`

const techniques = [
  { number: '01', title: 'Chain of thought', text: 'Разбивайте сложную задачу на проверяемые шаги.', tone: 'mint' },
  { number: '02', title: 'Role prompting', text: 'Задавайте экспертизу и рамки, в которых работает модель.', tone: 'sun' },
  { number: '03', title: 'Few-shot', text: 'Показывайте несколько эталонных примеров ожидаемого результата.', tone: 'coral' },
]
const defaultTemplates: PromptTemplate[] = [
  { title: 'Research synthesizer', description: 'Сводка интервью в решения для продукта', content: starterPrompt, tags: ['research', 'json'] },
  { title: 'Editorial copilot', description: 'Редакторский бриф для сильного первого черновика', content: '## Editorial brief\n\nRole: {{role}}\nTopic: {{topic}}\nTone: clear, human, precise.', tags: ['writing'] },
]

function App() {
  const [activeSection, setActiveSection] = useState<Section>('overview')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [email, setEmail] = useState('')
  const [prompt, setPrompt] = useState(starterPrompt)
  const [title, setTitle] = useState('Untitled template')
  const [description, setDescription] = useState('')
  const [saved, setSaved] = useState<PromptTemplate[]>(defaultTemplates)
  const [savedNotice, setSavedNotice] = useState(false)
  const highlightedPrompt = useMemo(() => highlightPrompt(prompt), [prompt])

  function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.includes('@')) { setLoginError('Введите рабочий email, например name@company.com'); return }
    setIsLoggedIn(true); setShowLogin(false); setLoginError('')
  }
  function saveTemplate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim() || prompt.trim().length < 20) return
    setSaved((items) => [{ title: title.trim(), description: description.trim() || 'Мой prompt-шаблон', content: prompt, tags: ['personal'] }, ...items])
    setSavedNotice(true)
    window.setTimeout(() => setSavedNotice(false), 2600)
  }
  function openEditor() {
    if (!isLoggedIn) { setShowLogin(true); return }
    setActiveSection('editor')
  }

  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={() => setActiveSection('overview')} aria-label="PromptLab, на главную"><span className="brand-mark">∈</span><span>prompt<span>lab</span></span></button>
      <nav aria-label="Основная навигация"><button className={activeSection === 'library' ? 'nav-link active' : 'nav-link'} onClick={() => setActiveSection('library')}>Library <span>12</span></button><button className={activeSection === 'editor' ? 'nav-link active' : 'nav-link'} onClick={openEditor}>Workspace</button></nav>
      <div className="top-actions"><button className="icon-button" aria-label="Поиск">⌕</button>{isLoggedIn ? <button className="avatar" onClick={() => setActiveSection('editor')} aria-label="Открыть профиль">AK</button> : <button className="login-button" onClick={() => setShowLogin(true)}>Войти <span>↗</span></button>}</div>
    </header>
    <main>
      {activeSection === 'overview' && <><section className="hero-section"><div className="eyebrow"><span className="live-dot" /> Prompt engineering, made clear</div><h1>Think in prompts.<br /><em>Build with intent.</em></h1><p className="hero-copy">Изучайте техники, создавайте точные шаблоны и делитесь подходами, которые работают.</p><div className="hero-actions"><button className="primary-button" onClick={openEditor}>Создать шаблон <span>↗</span></button><button className="text-button" onClick={() => setActiveSection('library')}>Исследовать библиотеку <span>→</span></button></div><div className="hero-note"><span>✳</span> Built for curious minds<br /><small>24 шаблона уже в библиотеке</small></div></section><section className="stats-row" aria-label="Статистика PromptLab"><div><strong>12</strong><span>techniques</span></div><div><strong>24</strong><span>community prompts</span></div><div><strong>4.9</strong><span>avg. usefulness</span></div><div className="quote">“The best prompt is a<br /><b>well-framed question.</b>”</div></section><section className="technique-section"><div className="section-heading"><div><p className="kicker">THE STARTING POINT</p><h2>A better way to ask.</h2></div><button className="text-button" onClick={() => setActiveSection('library')}>View all techniques <span>↗</span></button></div><div className="technique-grid">{techniques.map((technique) => <article className={`technique-card ${technique.tone}`} key={technique.number}><div className="card-top"><span>{technique.number}</span><span>↗</span></div><h3>{technique.title}</h3><p>{technique.text}</p><button onClick={() => setActiveSection('library')}>Explore technique <span>→</span></button></article>)}</div></section></>}
      {activeSection === 'library' && <section className="page-section"><p className="kicker">PROMPT LIBRARY</p><h2>Find your next<br /><em>breakthrough.</em></h2><div className="filter-row"><button className="filter active">All techniques</button><button className="filter">Writing</button><button className="filter">Research</button><button className="filter">Structured output</button></div><div className="library-list">{[...defaultTemplates, ...techniques.map((item) => ({ title: item.title, description: item.text, content: starterPrompt, tags: ['technique'] }))].map((item) => <article className="library-item" key={item.title}><div className="item-index">{item.tags[0]}</div><div><h3>{item.title}</h3><p>{item.description}</p></div><button className="round-arrow" aria-label={`Открыть ${item.title}`} onClick={() => { setPrompt(item.content); openEditor() }}>↗</button></article>)}</div></section>}
      {activeSection === 'editor' && <section className="page-section editor-page"><div className="editor-header"><div><p className="kicker">WORKSPACE / NEW TEMPLATE</p><h2>Shape your<br /><em>thinking.</em></h2></div><div className="save-status">{savedNotice && <span>✓ Saved to workspace</span>}</div></div><form className="editor-layout" onSubmit={saveTemplate}><div className="editor-fields"><label>Template name<input value={title} onChange={(event) => setTitle(event.target.value)} required /></label><label>Short description<textarea className="short-input" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What is this prompt for?" /></label><div className="tagline"><span>⌘</span> Use <code>{'{{variable}}'}</code> for dynamic inputs</div><button className="primary-button save-button" type="submit">Save template <span>↗</span></button></div><div className="prompt-editor"><div className="editor-toolbar"><span><i /> LIVE PREVIEW</span><span>Markdown-ish syntax</span></div><div className="code-wrap"><pre aria-hidden="true" dangerouslySetInnerHTML={{ __html: highlightedPrompt }} /><textarea aria-label="Редактор prompt-шаблона" value={prompt} onChange={(event) => setPrompt(event.target.value)} spellCheck="false" /></div><div className="editor-footer"><span>{prompt.length} characters</span><span>⌘ Enter to save</span></div></div></form></section>}
      {activeSection === 'saved' && <section className="page-section"><p className="kicker">YOUR WORKSPACE</p><h2>Saved<br /><em>templates.</em></h2><div className="library-list">{saved.map((item) => <article className="library-item" key={`${item.title}-${item.tags[0]}`}><div className="item-index">{item.tags[0]}</div><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></section>}
    </main>
    <footer><span>promptlab® / 2026</span><span>Learn deliberately. Build thoughtfully.</span><button onClick={() => setActiveSection('saved')}>Your templates <span>↗</span></button></footer>
    {showLogin && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.currentTarget === event.target && setShowLogin(false)}><form className="login-modal" onSubmit={submitLogin}><button type="button" className="modal-close" onClick={() => setShowLogin(false)} aria-label="Закрыть">×</button><p className="kicker">WELCOME BACK</p><h2>Enter the<br /><em>workspace.</em></h2><label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" autoFocus required /></label>{loginError && <p className="error-message" role="alert">{loginError}</p>}<button className="primary-button" type="submit">Continue <span>↗</span></button><small>Demo mode: любой корректный email откроет workspace.</small></form></div>}
  </div>
}

export default App
