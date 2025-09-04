
import { useState } from 'react'
import AssistantBubble from '../components/AssistantBubble'
import UserBubble from '../components/UserBubble'
import InputBar from '../components/InputBar'
import { detectRisk } from '../lib/risk'
import { Link } from 'react-router-dom'

type Msg = { role:'assistant'|'user', text:string }

export default function Vent(){
  const [msgs, setMsgs] = useState<Msg[]>([{ role:'assistant', text:'Obrigado por me procurar. Quer me contar o que aconteceu hoje, do começo?' }])
  function send(text:string){
    const risk = detectRisk(text)
    setMsgs(m => [...m, {role:'user', text}])
    if (risk !== 'none'){
      setMsgs(m => [...m, {role:'assistant', text:'Percebo que talvez exista muito sofrimento agora. Você está seguro neste momento? Se precisar, posso te levar à ajuda imediata.'}])
      return
    }
    setMsgs(m => [...m, {role:'assistant', text:'Eu estou te ouvindo. O que mais doeu nisso tudo?'}])
  }
  return (
    <div className="grid gap-4">
      <div className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Desabafar</h2>
          <Link to="/ajuda-urgente" className="btn btn-outline">Ajuda imediata</Link>
        </div>
        <div className="mt-4 grid md:grid-cols-3 gap-3">
          <button className="btn btn-outline">O que aconteceu?</button>
          <button className="btn btn-outline">O que mais doeu?</button>
          <button className="btn btn-outline">Do que você precisa agora?</button>
        </div>
        <div className="mt-4 h-[48vh] overflow-auto flex flex-col gap-3 p-2 bg-slate-50 rounded-xl border">
          {msgs.map((m,i)=>(
            <div key={i} className={m.role==='assistant'?'':'flex justify-end'}>
              {m.role==='assistant' ? <AssistantBubble>{m.text}</AssistantBubble> : <UserBubble>{m.text}</UserBubble>}
            </div>
          ))}
        </div>
        <div className="mt-3"><InputBar onSend={send} /></div>
      </div>
    </div>
  )
}
