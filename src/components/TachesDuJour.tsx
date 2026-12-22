import { useState } from 'react'

const depart = [
  { id: 1, titre: 'Terminer les exercices JS', infos: 'Cours • 10:00', faite: true },
  { id: 2, titre: 'Pratiquer les composants React', infos: 'Cours • 14:00', faite: false },
  { id: 3, titre: "Planifier l'interface", infos: 'Projet • 17:30', faite: false },
]

export default function TachesDuJour() {
  const [taches, setTaches] = useState(depart)

  function basculer(id: number) {
    setTaches(taches.map((t) => (t.id === id ? { ...t, faite: !t.faite } : t)))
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
            <button
              onClick={() => basculer(t.id)}
              aria-label={`Cocher ${t.titre}`}
              aria-pressed={t.faite}
              className={`h-6 w-6 shrink-0 rounded-full border text-sm ${
                t.faite ? 'border-accent bg-accent text-sur-accent' : 'border-discret'
              }`}
            >
              {t.faite && '✓'}
            </button>
            <div className="flex-1">
              <p className="text-sm font-medium">{t.titre}</p>
              <p className="text-xs text-discret">{t.infos}</p>
            </div>
            <span className="text-discret">›</span>
          </li>
        ))}
      </ul>
    </section>
  )
}