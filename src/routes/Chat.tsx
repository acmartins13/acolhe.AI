
import { useEffect, useRef, useState } from 'react'
import AssistantBubble from '../components/AssistantBubble'
import UserBubble from '../components/UserBubble'
import InputBar from '../components/InputBar'
import Modal from '../components/Modal'
import { detectRisk } from '../lib/risk'
import { Link } from 'react-router-dom'

type Msg = { role:'assistant'|'user', text:string }

export default function Chat(){
  const [msgs, setMsgs] = useState<Msg[]>([{ role:'assistant', text:'Oi, eu estou aqui com você. Esta conversa é anônima. Posso te ouvir?' }])
  const [showUrgent, setShowUrgent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorText, setErrorText] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(()=>{ listRef.current?.scrollTo({top:999999, behavior:'smooth'}) },[msgs, loading])

  async function talkToServer(history: Msg[]){
    setLoading(true)
    setErrorText(null)
    let gotChunk = false
    const timeout = setTimeout(()=>{
      if(!gotChunk){ setErrorText('Não recebi resposta do servidor. Verifique sua chave no .env e se o backend está rodando.'); setLoading(false) }
    }, 10000)

    try {
      const payload = { messages: history.map(m => ({ role: m.role, content: m.text })) }
      const resp = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const ct = resp.headers.get('content-type') || ''
      if (!resp.ok){
        const text = await resp.text()
        throw new Error(text || 'Falha na API')
      }
      // Non-SSE fallback
      if (!ct.includes('text/event-stream')){
        const data = await resp.json().catch(()=>null)
        const text = (data && (data.output_text || data.text || data.message)) || 'Desculpe, tive um problema ao responder.'
        setMsgs(m => [...m, { role:'assistant', text }])
        return
      }

      const reader = resp.body!.getReader()
      const decoder = new TextDecoder()
      let assistantText = ''
      setMsgs(m => [...m, { role: 'assistant', text: '' }])

      while (true){
        const { value, done } = await reader.read()
        if (done) break
        gotChunk = True as any
        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split('\n\n').filter(Boolean)
        for (const l of lines){
          if (!l.startsWith('data: ')) continue
          try {
            const json = JSON.parse(l.slice(6))
            if (json.type === 'delta'){
              assistantText += json.delta
              setMsgs(m => {
                const copy = [...m]
                copy[copy.length - 1] = { role:'assistant', text: assistantText }
                return copy
              })
            } else if (json.type === 'error'){
              setErrorText(json.message || 'Erro do servidor. Confira sua API key.')
            }
          } catch{}
        }
      }
    } catch (e:any){
      setErrorText(e?.message || 'Erro desconhecido')
    } finally {
      clearTimeout(timeout)
      setLoading(false)
    }
  }

  async function send(text:string){
    const risk = detectRisk(text)
    setMsgs(m => [...m, {role:'user', text}])
    if (risk === 'high'){
      setShowUrgent(true)
      setMsgs(m => [...m, {role:'assistant', text:'Percebo que pode haver risco agora. Vamos priorizar sua segurança. Você consegue ligar 192 neste momento? Posso ficar aqui enquanto você liga.'}])
      return
    }
    await talkToServer([...msgs, {role:'user', text}])
  }

  return (
    <div className="grid gap-4">
      <div className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Conversa acolhedora</h2>
          <Link to="/ajuda-urgente" className="btn btn-outline">Ajuda imediata</Link>
        </div>
        <div ref={listRef} className="mt-4 h-[52vh] overflow-auto flex flex-col gap-3 p-2 bg-slate-50 rounded-xl border">
          {msgs.map((m,i)=>(
            <div key={i} className={m.role==='assistant'?'':'flex justify-end'}>
              {m.role==='assistant' ? <AssistantBubble>{m.text || (i === msgs.length-1 && '...')}</AssistantBubble> : <UserBubble>{m.text}</UserBubble>}
            </div>
          ))}
          {loading && <div className="text-sm text-slate-500">gerando resposta...</div>}
          {errorText && <div className="text-sm text-red-600">{errorText}</div>}
        </div>
        <div className="mt-3"><InputBar onSend={send} /></div>
        <div className="mt-4 flex gap-2 flex-wrap">
          <Link to="/distracao" className="btn btn-outline">Respiração guiada (2 min)</Link>
          <Link to="/distracao" className="btn btn-outline">Exercício 5-4-3-2-1</Link>
          <Link to="/desabafar" className="btn btn-outline">Prefiro desabafar</Link>
        </div>
      </div>

      <Modal open={showUrgent} onClose={()=>setShowUrgent(false)} title="Priorizar sua segurança">
        <p className="text-slate-700">Se você está em risco agora, ligue para <span className="font-semibold">192 (SAMU)</span>. Apoio emocional 24h: <span className="font-semibold">188 (CVV)</span>.</p>
        <div className="mt-3 flex gap-2">
          <a className="btn btn-primary" href="tel:192">Ligar 192</a>
          <a className="btn btn-outline" href="tel:188">Ligar 188</a>
        </div>
      </Modal>
    </div>
  )
}
