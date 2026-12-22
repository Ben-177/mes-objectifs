export default function CarteProjet({ titre, categorie, progression }: {titre : string; categorie: string; progression: number}) {
  return (
    <article className="w-40 shrink-0 rounded-xl bg-carte p-3">
      <h3 className="font-semibold">{titre}</h3>
      <p className="text-xs text-discret">{categorie}</p>
      <p className="mt-6 text-xs">{progression} %</p>
      <div className="h-1.5 rounded-full bg-discret/30">
        <div className="h-full rounded-full bg-accent" style={{ width: `${progression}%` }} />
      </div>
    </article>
  )
}