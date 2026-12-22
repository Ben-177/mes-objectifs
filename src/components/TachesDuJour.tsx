import { useLiveQuery } from 'dexie-react-hooks'
import { db, aujourdhui, sauverEtapes } from '../db'

export default function TachesDuJour() {
  const objectifs = useLiveQuery(() => db.objectifs.toArray(), []) ?? []
  const taches = objectifs
    .flatMap((o) => (o.etapes ?? [])
      .filter((e) => e.date === aujourdhui())
      .map((e) => ({ ...e, objectif: o })))
    .sort((a, b) => (a.heure ?? '').localeCompare(b.heure ?? ''))

  return (
    <section className="mt-6">
      <h2 className="mb-2 text-lg font-semibold">Tâches du jour ({taches.length})</h2>
      <ul className="divide-y divide-discret/20">
        {taches.map((t) => (
          <li key={`${t.objectif.id}-${t.id}`} className="flex items-center gap-3 py-3">
            <input type="checkbox" checked={t.faite} aria-label={t.texte}
              className="h-5 w-5"
              onChange={() => sauverEtapes(t.objectif.id, (t.objectif.etapes ?? []).map((e) =>
                e.id === t.id ? { ...e, faite: !e.faite } : e))} />
            <div>
              <p className="text-sm font-medium">{t.texte}</p>
              <p className="text-xs text-discret">{t.objectif.titre} {t.heure && `• ${t.heure}`}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}