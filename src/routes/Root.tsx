
import { Outlet, Link, useLocation } from 'react-router-dom'
export default function Root(){
  const { pathname } = useLocation()
  return (
    <div className="min-h-screen bg-stone-50">
      <header className="sticky top-0 z-10 bg-stone-50/80 backdrop-blur border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="font-semibold text-lg">Acolhe.<span className="text-indigo-600">AI</span></Link>
          <nav className="flex gap-4 text-sm">
            <Link className="hover:underline" to="/conversar">Quero conversar</Link>
            <Link className="hover:underline" to="/ajuda-urgente">Ajuda imediata</Link>
            <Link className="hover:underline" to="/desabafar">Desabafar</Link>
            <Link className="hover:underline" to="/distracao">Distração</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8"><Outlet/></main>
      <footer className="border-t">
        <div className="max-w-4xl mx-auto px-4 py-6 text-sm text-slate-600">
          <p>Este site não substitui atendimento médico/psicológico. Em emergências: <b>192</b>. Apoio emocional: <b>188 (CVV)</b>.</p>
          <p className="mt-2">Rota atual: <code>{pathname}</code></p>
        </div>
      </footer>
    </div>
  )
}
