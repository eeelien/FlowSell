import { NextResponse } from 'next/server'
import sql from '@/lib/db'
import { informadorPrompt } from '@/agents/informador'
import { catalogoPrompt } from '@/agents/catalogo'
import { checkoutPrompt } from '@/agents/checkout'

const OPENROUTER_KEY = process.env.OPENROUTER_API_KEY

async function callLLM(systemPrompt: string, messages: any[]) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'meta-llama/llama-3.1-8b-instruct:free',
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
    }),
  })
  const data = await res.json()
  return data.choices?.[0]?.message?.content || 'Lo siento, intenta de nuevo.'
}

function detectPhase(message: string, currentPhase: string): string {
  const lower = message.toLowerCase()
  if (currentPhase === 'checkout') return 'checkout'
  if (lower.includes('comprar') || lower.includes('quiero') || lower.includes('precio') || lower.includes('cuánto')) return 'checkout'
  if (lower.includes('catálogo') || lower.includes('producto') || lower.includes('tienes') || lower.includes('vende')) return 'catalogo'
  return currentPhase
}

export async function POST(req: Request) {
  const { message, sessionId } = await req.json()

  // Get or create conversation
  const [existing] = await sql`SELECT * FROM conversations WHERE session_id = ${sessionId}`
  let phase = existing?.phase || 'info'

  // Detect new phase
  const newPhase = detectPhase(message, phase)

  // Update phase
  await sql`
    INSERT INTO conversations (session_id, phase) VALUES (${sessionId}, ${newPhase})
    ON CONFLICT (session_id) DO UPDATE SET phase = ${newPhase}
  `

  // Save user message
  await sql`INSERT INTO messages (session_id, role, content) VALUES (${sessionId}, 'user', ${message})`

  // Get history
  const history = await sql`SELECT role, content FROM messages WHERE session_id = ${sessionId} ORDER BY created_at DESC LIMIT 10`
  const messages = history.reverse().map((m: any) => ({ role: m.role, content: m.content }))

  // Get products for catalog/checkout
  const products = await sql`SELECT * FROM products`

  // Select agent
  let systemPrompt = informadorPrompt
  if (newPhase === 'catalogo') systemPrompt = catalogoPrompt(products)
  if (newPhase === 'checkout') systemPrompt = checkoutPrompt(products[0])

  const reply = await callLLM(systemPrompt, messages.slice(0, -1))

  // Save assistant message
  await sql`INSERT INTO messages (session_id, role, content) VALUES (${sessionId}, 'assistant', ${reply})`

  return NextResponse.json({ reply, phase: newPhase, agent: newPhase })
}
