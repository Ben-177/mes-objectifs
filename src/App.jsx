import { useEffect, useState } from 'react'
import CarteSemaine from './components/CarteSemaine'
import CarteProjet from './components/CarteProjet'
import TachesDuJour from './components/TachesDuJour'
import Entete from './components/Entete'
import BarreNavigation from './components/BarreNavigation'


function themeInitial() {
  const sauve = localStorage.getItem('theme')
  if (sauve) return sauve
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const projets = [
  { id: 1, titre: 'Apprendre React', categorie: 'Études', progression: 45 },
  { id: 2, titre: 'Appli objectifs', categorie: 'Projet', progression: 20 },
  { id: 3, titre: 'Lire 12 livres', categorie: 'Personnel', progression: 33 },
]

export default function App() {

  const [onglet, setOnglet] = useState('Accueil')
  const [theme, setTheme] = useState(themeInitial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <main className="pb-28 mx-auto max-w-md p-6">
      <Entete theme={theme} changerTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />

      <CarteSemaine faits={3} total={5} />

      <h2 className="mt-6 mb-3 text-lg font-semibold">Projets en cours</h2>
      <div className="flex gap-3 overflow-x-auto">
        {projets.map((p) => (
          <CarteProjet key={p.id} {...p} />
        ))}
      </div>
      <TachesDuJour />
      <BarreNavigation actif={onglet} choisir={setOnglet} />
    </main>
  )
}