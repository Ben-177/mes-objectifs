import { useState, type FormEvent } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Etape } from '../db'
import { aujourdhui } from '../db';

export default function DetailObjectif({ id, fermer }: { id: number; fermer: () => void }) {

  const objectif = useLiveQuery(() => db.objectifs.get(id), [id])
  const [texte, setTexte] = useState('')
  const [edition, setEdition] = useState(false)
  const [titre, setTitre] = useState('')
  const [categorie, setCategorie] = useState('')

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

  async function modifier(e: FormEvent) {
    e.preventDefault()
    if (!titre.trim()) return
    await db.objectifs.update(id, { titre: titre.trim(), categorie: categorie.trim() })
    setEdition(false)
 }

  return (
    <div className="fixed inset-0 z-20 overflow-y-auto bg-fond">
      <div className="mx-auto max-w-md p-6">
        <button onClick={fermer} className="text-discret cursor-pointer"> ‹ retour </button>
        {edition ? (
            <form onSubmit={modifier} className="mt-4 space-y-2">
                <input value={titre} onChange={(e) => setTitre(e.target.value)}
                    aria-label="Titre" className="w-full rounded-xl bg-carte p-3" />
                <input value={categorie} onChange={(e) => setCategorie(e.target.value)}
                    aria-label="Catégorie" className="w-full rounded-xl bg-carte p-3" />
                <button className="rounded-full bg-accent px-4 py-2 text-sur-accent">Enregistrer</button>
                <button type="button" onClick={() => setEdition(false)}
                    className="px-4 py-2 text-discret">Annuler</button>
            </form>
        ) : (
            <>
                <h2 className="mt-4 text-3xl font-bold">{objectif.titre}</h2>
                <p className="text-discret">{objectif.categorie} • {objectif.progression} %</p>
                <button
                    onClick={() => {
                        setTitre(objectif.titre)
                        setCategorie(objectif.categorie)
                        setEdition(true)
                    }}
                    className="mt-2 text-sm underline"
                >
                    Modifier
                </button>
            </>
        )}

        <ul className="mt-6 space-y-2">
            {etapes.map((etape) => (
                <li key={etape.id} className="flex items-center rounded-xl bg-carte">
                    <label className="flex flex-1 items-center gap-3 p-3">
                        <input type="checkbox" checked={etape.faite}
                            onChange={() => sauver(etapes.map((x) =>
                                x.id === etape.id ? { ...x, faite: !x.faite } : x))} />
                            {etape.texte}
                    </label>
                    
                    <button className="text-xs underline"
                        onClick={() => sauver(etapes.map((x) =>
                            x.id === etape.id ? { ...x, date: aujourdhui() } : x))}>
                        {etape.date === aujourdhui() ? 'Prévue ✓' : "Aujourd'hui"}
                    </button>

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