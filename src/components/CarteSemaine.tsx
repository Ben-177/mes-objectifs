export default function CarteSemaine({ faits, total } : {faits: number; total: number}) {
  const pourcent = total ? (faits / total) * 100 : 0

  return (
    <section className="mt-6 rounded-2xl bg-[#26332b] p-5 text-white">
      <p className="text-sm">Objectifs atteints</p>
      <p className="text-4xl font-bold">{faits} / {total}</p>
      <p className="text-sm">au total</p>
      <div className="mt-3 h-1.5 rounded-full bg-white/30">
        <div className="h-full rounded-full bg-white" style={{ width: `${pourcent}%` }} />
      </div>
    </section>
  )
}