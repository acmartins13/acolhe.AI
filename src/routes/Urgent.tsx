
import { useState } from 'react'
export default function Urgent(){
  const [city, setCity] = useState('')
  return (
    <div className="grid gap-4">
      <div className="card">
        <h2 className="text-xl font-semibold">Ajuda imediata</h2>
        <p className="mt-2">Sinto muito que esteja tão difícil. Vamos priorizar sua segurança agora.</p>
        <div className="mt-4 flex gap-2 flex-wrap">
          <a className="btn btn-primary" href="tel:192">Ligar 192 (SAMU)</a>
          <a className="btn btn-outline" href="tel:188">Ligar 188 (CVV)</a>
        </div>
      </div>
      <div className="card">
        <h3 className="font-semibold">Passo a passo imediato</h3>
        <ol className="list-decimal ml-6 mt-2 space-y-1 text-slate-700">
          <li>Se estiver sozinho(a), envie uma mensagem para alguém de confiança agora.</li>
          <li>Se houver risco iminente, ligue 192 ou vá ao pronto-socorro mais próximo.</li>
          <li>Se tomou/pretende tomar algo, peça ajuda presencial e não fique sozinho(a).</li>
        </ol>
        <div className="mt-4">
          <label className="text-sm text-slate-600">Cidade/bairro (opcional):</label>
          <input className="border rounded-xl px-3 py-2 w-full mt-1" placeholder="Ex.: Belo Horizonte, Centro" value={city} onChange={e=>setCity(e.target.value)} />
          <a className="btn btn-outline mt-3 w-full" target="_blank" rel="noreferrer" href={"https://www.google.com/maps/search/hospital+UPA+SAMU+perto+de+"+encodeURIComponent(city||'mim')}>Mostrar unidades próximas (Google Maps)</a>
        </div>
      </div>
    </div>
  )
}
