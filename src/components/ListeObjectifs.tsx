import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'
import CarteProjet from './CarteProjet'

const filtres = ['Tous', 'En cours', 'Atteints']

export default function ListeObjectifs({ ouvrir }: { ouvrir: (id: number) => void }) {
  const [filtre, setFiltre] = useState('Tous')
  const [recherche, setRecherche] = useState('')
  const objectifs = useLiveQuery(() => db.objectifs.toArray(), []) ?? []

  const visibles = objectifs.filter((o) => {
    const bonStatut =
      filtre === 'Tous' || (filtre === 'Atteints') === (o.progression === 100)
    const bonTexte = o.titre.toLowerCase().includes(recherche.toLowerCase())
    return bonStatut && bonTexte
  })

  return (
    <section>
      <h1 className="text-2xl font-bold">Objectifs</h1>

      <input value={recherche} onChange={(e) => setRecherche(e.target.value)}
        placeholder="Rechercher" className="mt-4 w-full rounded-xl bg-carte p-3" />

      <div className="mt-3 flex gap-2">
        {filtres.map((f) => (
          <button key={f} onClick={() => setFiltre(f)}
            className={`rounded-full px-4 py-2 text-sm ${
              filtre === f ? 'bg-accent text-sur-accent' : 'bg-carte'}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {visibles.map((o) => (
          <button key={o.id} onClick={() => ouvrir(o.id)} className="text-left [&>article]:w-full">
            <CarteProjet {...o} />
          </button>
        ))}
      </div>
      {visibles.length === 0 && <p className="text-discret">Aucun objectif ici.</p>}
    </section>
  )
}