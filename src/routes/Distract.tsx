
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function Timer({ seconds, onEnd }:{ seconds:number, onEnd:()=>void }){
  const [left, setLeft] = useState(seconds)
  useEffect(()=>{
    const id = setInterval(()=> setLeft(l=>{ if (l<=1){ clearInterval(id); onEnd(); return 0 } return l-1 }), 1000)
    return ()=> clearInterval(id)
  },[])
  return <div className="text-2xl font-mono">{left}s</div>
}
function Breath(){ const [done,setDone]=useState(false); return (<div className="card"><h3 className="font-semibold text-lg">Respiração 2 minutos</h3>{!done?(<div className="mt-3 space-y-3"><p>Inspire 4s • Segure 4s • Expire 6s. Siga seu ritmo confortável.</p><Timer seconds={120} onEnd={()=>setDone(true)} /></div>):<p>Como você se sente agora? Pode fazer outra rodada ou voltar à conversa.</p>}</div>) }
function Grounding(){ const [done,setDone]=useState(false); return (<div className="card"><h3 className="font-semibold text-lg">Exercício 5-4-3-2-1</h3>{!done?(<ol className="list-decimal ml-6 mt-2 space-y-1"><li>5 coisas que você vê</li><li>4 coisas que você sente (tato)</li><li>3 sons que você ouve</li><li>2 cheiros</li><li>1 gosto</li></ol>):<p>Ótimo. Quer outra atividade?</p>}<div className="mt-3"><button className="btn btn-outline" onClick={()=>setDone(true)}>Concluir</button></div></div>) }
function NatureSounds(){ const audioRef=useRef<HTMLAudioElement>(null); return (<div className="card"><h3 className="font-semibold text-lg">Sons de natureza (5 min)</h3><audio ref={audioRef} controls className="mt-2 w-full"><source src="https://cdn.pixabay.com/audio/2021/11/17/audio_3f0dcb3f67.mp3" type="audio/mpeg" /></audio><p className="text-sm text-slate-600 mt-2">Fonte: Pixabay (licença livre).</p></div>) }
function BubbleGame(){ const canvasRef=useRef<HTMLCanvasElement>(null); useEffect(()=>{ const c=canvasRef.current!,ctx=c.getContext('2d')!; let w=c.width=600,h=c.height=250; let bubbles=Array.from({length:20},()=>({x:Math.random()*w,y:h+Math.random()*200,r:5+Math.random()*15,s:1+Math.random()*2})); let raf:number; function loop(){ ctx.clearRect(0,0,w,h); for(const b of bubbles){ ctx.beginPath(); ctx.arc(b.x,b.y,b.r,0,Math.PI*2); ctx.fillStyle='rgba(99,102,241,0.25)'; ctx.fill(); b.y-=b.s; if(b.y<-20){ b.y=h+20; b.x=Math.random()*w } } raf=requestAnimationFrame(loop) } loop(); return ()=> cancelAnimationFrame(raf) },[]); return (<div className="card"><h3 className="font-semibold text-lg">Joguinho simples</h3><canvas ref={canvasRef} width={600} height={250} className="mt-2 w-full border rounded-xl bg-white"></canvas><p className="text-sm text-slate-600 mt-2">Apenas observe as bolhas subirem. Respire junto.</p></div>) }
export default function Distract(){ return (<div className="grid gap-4"><div className="flex items-center justify-between"><h2 className="text-xl font-semibold">Distração e regulação</h2><Link to="/conversar" className="btn btn-outline">Voltar à conversa</Link></div><div className="grid md:grid-cols-2 gap-4"><Breath/><Grounding/><NatureSounds/><BubbleGame/></div></div>) }
