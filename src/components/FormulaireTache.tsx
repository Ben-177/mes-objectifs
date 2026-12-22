import { useState, type FormEvent } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, aujourdhui, sauverEtapes } from '../db'

export default function FormulaireTache({ fermer }: { fermer: () => void }) {
  const objectifs = useLiveQuery(() => db.objectifs.toArray(), []) ?? []
  const [choix, setChoix] = useState('')
  const [texte, setTexte] = useState('')
  const [date, setDate] = useState(aujourdhui())
  const [heure, setHeure] = useState('')

  async function enregistrer(e: FormEvent) {
    e.preventDefault()
    const objectif = objectifs.find((o) => o.id === Number(choix))
    if (!objectif || !texte.trim()) return
    await sauverEtapes(objectif.id, [...(objectif.etapes ?? []),
      { id: Date.now(), texte: texte.trim(), faite: false, date, heure }])
    fermer()
  }

  const champ = 'w-full rounded-xl border border-discret/40 bg-fond p-3'

  return (
    <div className="fixed inset-0 z-10 flex items-end bg-black/50">
      <form onSubmit={enregistrer} className="mx-auto w-full max-w-md space-y-3 rounded-t-3xl bg-carte p-6">
        <h2 className="text-lg font-semibold">Nouvelle tâche</h2>
        <select required value={choix} onChange={(e) => setChoix(e.target.value)} className={champ}>
          <option value="">Choisir un objectif</option>
          {objectifs.map((o) => <option key={o.id} value={o.id}>{o.titre}</option>)}
        </select>
        <input required value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Tâche" className={champ} />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={champ} />
        <input type="time" value={heure} onChange={(e) => setHeure(e.target.value)} className={champ} />
        <button className="w-full rounded-full bg-accent p-3 text-sur-accent">Enregistrer</button>
        <button type="button" onClick={fermer} className="w-full p-2 text-discret">Annuler</button>
      </form>
    </div>
  )
}