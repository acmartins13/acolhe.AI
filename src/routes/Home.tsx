
import { Link } from 'react-router-dom'
export default function Home(){
  return (
    <div className="text-center">
      <h1 className="text-3xl md:text-5xl font-bold mt-4">Você não está sozinho.</h1>
      <p className="mt-3 text-slate-600">Estamos aqui para conversar, agora mesmo.</p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Link to="/conversar" className="btn btn-primary">Quero conversar</Link>
        <Link to="/ajuda-urgente" className="btn btn-outline">Preciso de ajuda urgente</Link>
      </div>
      <section className="mt-12 grid md:grid-cols-3 gap-4">
        <div className="card"><h3 className="font-semibold text-lg">Ajuda imediata</h3><p className="text-slate-600 mt-2">Recursos rápidos se você está em risco agora.</p><Link to="/ajuda-urgente" className="btn btn-outline mt-4 w-full">Abrir</Link></div>
        <div className="card"><h3 className="font-semibold text-lg">Desabafar</h3><p className="text-slate-600 mt-2">Um espaço de escuta, sem julgamentos.</p><Link to="/desabafar" className="btn btn-outline mt-4 w-full">Abrir</Link></div>
        <div className="card"><h3 className="font-semibold text-lg">Distração</h3><p className="text-slate-600 mt-2">Ferramentas breves para aliviar um pouco agora.</p><Link to="/distracao" className="btn btn-outline mt-4 w-full">Abrir</Link></div>
      </section>
    </div>
  )
}
