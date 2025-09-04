
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import OpenAI from 'openai'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (req,res)=>{
  res.json({ ok: true, hasKey: !!process.env.OPENAI_API_KEY })
})

const apiKey = process.env.OPENAI_API_KEY
if (!apiKey) {
  console.warn('[WARN] OPENAI_API_KEY ausente no .env')
}
const client = new OpenAI({ apiKey })

const SYS_PROMPT = `Você é um assistente de acolhimento emocional.
Seu estilo é calmo, respeitoso e não-julgador. Valide sentimentos, use frases curtas.
Se notar risco de autoagressão ou suicídio, diga com cuidado que a segurança é prioridade
e recomende ligar 192 (SAMU) no Brasil e 188 (CVV) para apoio emocional 24h.
Deixe claro que você não substitui atendimento clínico.
Evite diagnósticos, receitas e instruções médicas. Não minimize a dor do usuário.`

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body || {}
    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages ausente' })
    }
    if (!apiKey) {
      return res.status(500).json({ error: 'OPENAI_API_KEY ausente. Crie .env e reinicie o servidor.' })
    }

    // Try to start streaming
    let stream
    try {
      stream = await client.responses.stream({
        model: 'gpt-4o-mini',
        input: [{ role: 'system', content: SYS_PROMPT }, ...messages],
        temperature: 0.7,
        max_output_tokens: 800,
      })
    } catch (err) {
      console.error('[OpenAI init error]', err)
      return res.status(500).json({ error: 'Falha ao iniciar stream com a OpenAI. Verifique sua API key / billing.' })
    }

    // SSE headers
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
    res.setHeader('Cache-Control', 'no-cache, no-transform')
    res.setHeader('Connection', 'keep-alive')
    res.flushHeaders?.()

    // optional keepalive
    res.write(`data: ${JSON.stringify({ type: 'delta', delta: '' })}\n\n`)

    stream.on('text', (delta) => {
      res.write(`data: ${JSON.stringify({ type: 'delta', delta })}\n\n`)
    })
    stream.on('end', () => {
      res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`)
      res.end()
    })
    stream.on('error', (err) => {
      console.error('[OpenAI stream error]', err)
      res.write(`data: ${JSON.stringify({ type: 'error', message: 'Erro na geração do texto' })}\n\n`)
      res.end()
    })

    await stream.finalContent()
  } catch (err) {
    console.error('[Server error]', err)
    if (!res.headersSent) res.status(500).json({ error: 'Falha no servidor' })
    else { try{res.end()}catch{} }
  }
})

const PORT = process.env.PORT || 8787
app.listen(PORT, () => { console.log(`Servidor em http://localhost:${PORT}`) })
