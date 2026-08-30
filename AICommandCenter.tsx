import { useState } from 'react'
import { Bot, Send, Sparkles } from 'lucide-react'
import { api } from '../lib/api'

interface ChatResponse {
  message: string
  actions?: Array<{ label: string; type: string; requiresApproval: boolean }>
}

export function AICommandCenter() {
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [answer, setAnswer] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function submit() {
    const prompt = input.trim()
    if (!prompt || busy) return

    setBusy(true)
    setError(null)
    try {
      const result = await api<ChatResponse>('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ message: prompt }),
      })
      setAnswer(result.message)
      setInput('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to contact the AI service.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card ai-card">
      <div className="ai-heading">
        <div className="icon-button"><Bot size={20} /></div>
        <div>
          <div className="eyebrow">AI COMMAND CENTER</div>
          <h2>What would you like me to handle?</h2>
        </div>
        <Sparkles size={18} className="muted" />
      </div>

      <div className="ai-input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="e.g. What needs my attention today?"
        />
        <button className="primary-button" onClick={submit} disabled={busy}>
          <Send size={16} />
          {busy ? 'Working…' : 'Ask'}
        </button>
      </div>

      {error && <div className="error-box">{error}</div>}

      {answer && (
        <div className="ai-answer">
          <div className="eyebrow">ASSISTANT</div>
          <div className="answer-text">{answer}</div>
        </div>
      )}

      {!answer && (
        <div className="suggestions">
          <button onClick={() => setInput('What needs my attention today?')}>What needs my attention today?</button>
          <button onClick={() => setInput('Show me overdue follow-ups.')}>Show me overdue follow-ups.</button>
          <button onClick={() => setInput('How many new leads do we have?')}>How many new leads do we have?</button>
        </div>
      )}
    </div>
  )
}
