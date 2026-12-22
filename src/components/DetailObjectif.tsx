import { useState, type FormEvent } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Etape } from '../db'

export default function DetailObjectif({ id, fermer }: { id: number; fermer: () => void }) {
  const objectif = useLiveQuery(() => db.objectifs.get(id), [id])
  const [texte, setTexte] = useState('')
  if (!objectif) return null
  const etapes = objectif.etapes ?? []

  async function sauver(liste: Etape[]) {
    const faites = liste.filter((e) => e.faite).length
    const progression = liste.length ? Math.round((faites / liste.length) * 100) : 0
    await db.objectifs.update(id, { etapes: liste, progression })
  }

  async function ajouter(e: FormEvent) {
    e.preventDefault()
    if (!texte.trim()) return
    await sauver([...etapes, { id: Date.now(), texte: texte.trim(), faite: false }])
    setTexte('')
  }

  return (
    <div className="fixed inset-0 z-20 overflow-y-auto bg-fond">
      <div className="mx-auto max-w-md p-6">
        <button onClick={fermer} className="text-discret">‹ Retour</button>
        <h2 className="mt-4 text-3xl font-bold">{objectif.titre}</h2>
        <p className="text-discret">{objectif.categorie} • {objectif.progression} %</p>
        <ul className="mt-6 space-y-2">
            {etapes.map((etape) => (
                <li key={etape.id} className="flex items-center rounded-xl bg-carte">
                    <label className="flex flex-1 items-center gap-3 p-3">
                        <input type="checkbox" checked={etape.faite}
                            onChange={() => sauver(etapes.map((x) =>
                                x.id === etape.id ? { ...x, faite: !x.faite } : x))} />
                            {etape.texte}
                    </label>
                    <button
                        onClick={() => {
                        if (confirm(`Supprimer « ${etape.texte} » ?`)) {
                            sauver(etapes.filter((x) => x.id !== etape.id))
                        }
                        }}
                        aria-label={`Supprimer ${etape.texte}`}
                        className="p-3 text-discret"
                    >
                        ✕
                    </button>
                </li>
            ))}
        </ul>
        <form onSubmit={ajouter} className="mt-4 flex gap-2">
          <input value={texte} onChange={(e) => setTexte(e.target.value)}
            placeholder="Nouvelle étape" className="min-w-0 flex-1 rounded-xl bg-carte p-3" />
          <button className="rounded-xl bg-accent px-4 text-sur-accent">Ajouter</button>
        </form>
      </div>
    </div>
  )
}