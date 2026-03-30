'use client'
import { useEffect, useRef, useState } from 'react'

interface Message { role: 'user' | 'assistant'; content: string; agent?: string }

const agentLabel: Record<string, string> = {
  info: '🤖 Informador',
  catalogo: '🛍 Catálogo',
  checkout: '💳 Checkout',
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: '¡Hola! 👋 Bienvenido. ¿En qué te puedo ayudar hoy?', agent: 'info' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [phase, setPhase] = useState('info')
  const [sessionId] = useState(() => Math.random().toString(36).slice(2))
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim()) return

    const userMsg = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMsg, sessionId })
    })
    const data = await res.json()
    setPhase(data.phase)
    setMessages(prev => [...prev, { role: 'assistant', content: data.reply, agent: data.agent }])
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-emerald-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg flex flex-col overflow-hidden" style={{ height: '85vh' }}>
        {/* Header */}
        <div className="bg-emerald-500 p-4 text-white">
          <h1 className="font-bold text-lg">🏪 FlowSell</h1>
          <p className="text-emerald-100 text-sm">Agente activo: {agentLabel[phase] || '🤖 Informador'}</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                m.role === 'user'
                  ? 'bg-emerald-500 text-white rounded-br-sm'
                  : 'bg-gray-100 text-gray-800 rounded-bl-sm'
              }`}>
                {m.role === 'assistant' && m.agent && (
                  <p className="text-xs text-gray-400 mb-1">{agentLabel[m.agent]}</p>
                )}
                <p className="leading-relaxed whitespace-pre-wrap">{m.content}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form onSubmit={sendMessage} className="p-4 border-t flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Escribe tu mensaje..."
            className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <button type="submit" disabled={loading || !input.trim()}
            className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors disabled:opacity-50">
            →
          </button>
        </form>
      </div>

      <a href="/setup" className="mt-4 text-sm text-gray-400 hover:text-gray-600">← Volver al setup</a>
    </div>
  )
}
