import { useState, type FormEvent } from 'react'
import { db } from '../db'

export default function FormulaireObjectif({ fermer }: {fermer: () => void }) {
  const [titre, setTitre] = useState('')
  const [categorie, setCategorie] = useState('')

  async function enregistrer(e: FormEvent) {
    e.preventDefault()
    if (!titre.trim()) return
    await db.objectifs.add({ titre: titre.trim(), categorie, progression: 0 })
    fermer()
  }

  const champ = 'w-full rounded-xl border border-discret/40 bg-fond p-3'

  return (
    <div className="fixed inset-0 z-10 flex items-end bg-black/50">
      <form onSubmit={enregistrer} className="mx-auto w-full max-w-md space-y-3 rounded-t-3xl bg-carte p-6">
        <h2 className="text-lg font-semibold">Nouvel objectif</h2>
        <input className={champ} placeholder="Titre" value={titre}
          onChange={(e) => setTitre(e.target.value)} autoFocus />
        <input className={champ} placeholder="Catégorie" value={categorie}
          onChange={(e) => setCategorie(e.target.value)} />
        <button className="w-full rounded-full bg-accent p-3 text-sur-accent">Enregistrer</button>
        <button type="button" onClick={fermer} className="w-full p-2 text-discret">Annuler</button>
      </form>
    </div>
  )
}