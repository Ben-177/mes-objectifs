import { useEffect, useState } from 'react'
import CarteSemaine from './components/CarteSemaine'
import CarteProjet from './components/CarteProjet'
import TachesDuJour from './components/TachesDuJour'
import Entete from './components/Entete'
import BarreNavigation from './components/BarreNavigation'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from './db'
import FormulaireObjectif from './components/FormulaireObjectif'
import DetailObjectif from './components/DetailObjectif'


function themeInitial() {
  const sauve = localStorage.getItem('theme')
  if (sauve) return sauve
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {

  const [onglet, setOnglet] = useState('Accueil')
  const [theme, setTheme] = useState(themeInitial)
  const [selection, setSelection] = useState<number | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const projets = useLiveQuery(() => db.objectifs.toArray(), []) ?? []
  const [formulaire, setFormulaire] = useState(false)

  return (
    <main className="pb-28 mx-auto max-w-md p-6">
      <Entete theme={theme} changerTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />

      <CarteSemaine faits={projets.filter((p) => p.progression === 100).length} total={projets.length} />

      <h2 className="mt-6 mb-3 text-lg font-semibold">Projets en cours</h2>
      <div className="flex gap-3 overflow-x-auto">
        {projets.map((p) => (
          <button key={p.id} onClick={() => setSelection(p.id)} className="shrink-0 text-left">
            <CarteProjet {...p} />
          </button>
        ))}
      </div>
      <TachesDuJour />
      <BarreNavigation ajouter={() => setFormulaire(true)} actif={onglet} choisir={setOnglet} />
      {formulaire && <FormulaireObjectif fermer={() => setFormulaire(false)} />}
      {selection !== null && <DetailObjectif id={selection} fermer={() => setSelection(null)} />}
        
    </main>
  )
}