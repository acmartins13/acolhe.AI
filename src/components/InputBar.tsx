
import { useState } from 'react'
export default function InputBar({ onSend }:{ onSend:(text:string)=>void }){
  const [text, setText] = useState('')
  return (
    <form className="flex gap-2" onSubmit={(e)=>{e.preventDefault(); if(text.trim()) {onSend(text.trim()); setText('')}}}>
      <input className="flex-1 border rounded-xl px-3 py-2" placeholder="Escreva aqui..." value={text} onChange={(e)=>setText(e.target.value)} />
      <button className="btn btn-primary" type="submit">Enviar</button>
    </form>
  )
}
