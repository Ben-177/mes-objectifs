import { Calendar, House, Plus, Settings, Target } from 'lucide-react'

const onglets = [
  { nom: 'Accueil', Icone: House },
  { nom: 'Planning', Icone: Calendar },
  { nom: 'Objectifs', Icone: Target },
  { nom: 'Réglages', Icone: Settings },
]

export default function BarreNavigation({ actif, choisir,ajouter } : {actif: string; choisir: (nom: string) => void; ajouter: () => void}) {
  return (
    <div className="fixed inset-x-0 bottom-0 mx-auto flex max-w-md items-center gap-3 p-4">
      <nav className="flex flex-1 justify-around rounded-full bg-carte p-3 shadow-lg">
        {onglets.map(({ nom, Icone }) => (
          <button key={nom} onClick={() => choisir(nom)} aria-label={nom}
            className={actif === nom ? 'text-texte' : 'text-discret'}>
            <Icone size={22} />
          </button>
        ))}
      </nav>
      <button onClick={ajouter} aria-label="Ajouter" className="rounded-full bg-accent p-4 text-sur-accent shadow-lg">
        <Plus size={22} />
      </button>
    </div>
  )
}