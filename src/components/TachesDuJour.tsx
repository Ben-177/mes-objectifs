import { useState, type FormEvent } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { dbTaches } from '../db'

export default function TachesDuJour() {
  const aujourdhui = new Date().toLocaleDateString('en-CA') // ex. 2027-01-01
  const taches = useLiveQuery(
    () => dbTaches.taches.where('date').equals(aujourdhui).sortBy('heure'),
    [aujourdhui]) ?? []
  const [titre, setTitre] = useState('')
  const [categorie, setCategorie] = useState('')
  const [heure, setHeure] = useState('')

  async function ajouter(e: FormEvent) {
    e.preventDefault()
    if (!titre.trim()) return
    await dbTaches.taches.add({ titre: titre.trim(), categorie: categorie.trim(), heure, date: aujourdhui, faite: false })
    setTitre(''); setCategorie(''); setHeure('')
  }

  return (
    <section className="mt-6">
      <div className="mb-2 flex justify-between">
        <h2 className="text-lg font-semibold">Tâches du jour</h2>
        <span className="text-sm text-discret">{taches.length} tâches</span>
      </div>
      <ul className="divide-y divide-discret/20">
        {taches.map((t) => (
          <li key={t.id} className="flex items-center gap-3 py-3">
            <button onClick={() => dbTaches.taches.update(t.id, { faite: !t.faite })}
              aria-label={`Cocher ${t.titre}`} aria-pressed={t.faite}
              className={`h-6 w-6 shrink-0 rounded-full border text-sm ${t.faite ? 'border-accent bg-accent text-sur-accent' : 'border-discret'}`}>
              {t.faite && '✓'}
            </button>
            <div className="flex-1">
              <p className="text-sm font-medium">{t.titre}</p>
              <p className="text-xs text-discret">{[t.categorie, t.heure].filter(Boolean).join(' • ')}</p>
            </div>
            <button onClick={() => dbTaches.taches.delete(t.id)}
              aria-label={`Supprimer ${t.titre}`} className="p-2 text-discret">✕</button>
          </li>
        ))}
      </ul>
      <form onSubmit={ajouter} className="mt-3 space-y-2">
        <input value={titre} onChange={(e) => setTitre(e.target.value)}
          placeholder="Nouvelle tâche" className="w-full rounded-xl bg-carte p-3" />
        <div className="flex gap-2">
          <input value={categorie} onChange={(e) => setCategorie(e.target.value)}
            placeholder="Catégorie" className="min-w-0 flex-1 rounded-xl bg-carte p-3" />
          <input type="time" value={heure} onChange={(e) => setHeure(e.target.value)}
            aria-label="Heure" className="rounded-xl bg-carte p-3" />
          <button aria-label="Ajouter la tâche" className="rounded-xl bg-accent px-4 text-sur-accent">+</button>
        </div>
      </form>
    </section>
  )
}