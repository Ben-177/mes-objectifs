import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, aujourdhui, sauverEtapes } from '../db'

export default function Planning() {
  const [jour, setJour] = useState(aujourdhui())
  const objectifs = useLiveQuery(() => db.objectifs.toArray(), []) ?? []

  const choisi = new Date(`${jour}T12:00`)
  const semaine = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(choisi)
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + i) // commence le lundi
    return d
  })

  function changerSemaine(jours: number) {
    const d = new Date(choisi)
    d.setDate(d.getDate() + jours)
    setJour(d.toLocaleDateString('en-CA'))
  }

  const taches = objectifs
    .flatMap((o) => (o.etapes ?? [])
      .filter((e) => e.date === jour)
      .map((e) => ({ ...e, objectif: o })))
    .sort((a, b) => (a.heure ?? '').localeCompare(b.heure ?? ''))

  return (
    <section>
      <h1 className="text-2xl font-bold">Planning</h1>
      <div className="mt-4 flex items-center justify-between">
        <button onClick={() => changerSemaine(-7)} aria-label="Semaine précédente" className="p-2">‹</button>
        <h2 className="capitalize">
          {choisi.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
        </h2>
        <button onClick={() => changerSemaine(7)} aria-label="Semaine suivante" className="p-2">›</button>
      </div>

      <div className="mt-2 grid grid-cols-7 gap-1 text-center">
        {semaine.map((d) => {
          const cle = d.toLocaleDateString('en-CA')
          return (
            <button key={cle} onClick={() => setJour(cle)}
              className={`rounded-xl py-2 ${cle === jour ? 'bg-accent text-sur-accent' : ''}`}>
              <span className="block text-xs">{d.toLocaleDateString('fr-FR', { weekday: 'short' })}</span>
              <span className="font-semibold">{d.getDate()}</span>
            </button>
          )
        })}
      </div>

      <ul className="mt-6 space-y-3">
        {taches.map((t) => (
          <li key={`${t.objectif.id}-${t.id}`} className="flex gap-3">
            <span className="w-12 pt-3 text-xs text-discret">{t.heure || '—'}</span>
            <label className="flex flex-1 items-center gap-3 rounded-xl bg-carte p-3">
              <input type="checkbox" checked={t.faite}
                onChange={() => sauverEtapes(t.objectif.id, (t.objectif.etapes ?? []).map((e) =>
                  e.id === t.id ? { ...e, faite: !e.faite } : e))} />
              <span>
                <span className="block text-sm font-medium">{t.texte}</span>
                <span className="text-xs text-discret">{t.objectif.titre}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      {taches.length === 0 && <p className="text-discret">Rien de prévu ce jour-là.</p>}
    </section>
  )
}