import { Bell, Moon, Sun } from 'lucide-react'
import { lireProfil, t } from './preferences';

export default function Entete({ theme, changerTheme }: {theme: string; changerTheme: () => void}) {
  const profil = lireProfil()
  return (
    <header>
      <div className="flex items-center justify-between">
        <p className="-rotate-6 text-xs italic cursor-default">Petits pas,<br />grands résultats →</p>
        <div className="flex items-center gap-4">
          <button onClick={changerTheme} aria-label="Changer de thème">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Bell size={20} />
          {profil.photo
            ? <img src={profil.photo} alt="" className="h-9 w-9 rounded-full" />
            : <div className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sur-accent">{profil.nom[0]}</div>}
        </div>
      </div>
      <p className="mt-6 text-xl">{t('Bonjour,', 'Hello,')}</p>
      <h1 className="text-4xl font-bold">{profil.nom} 👋</h1>
      <p className="text-sm text-discret">Construis ce que tu aimes, un pas à la fois.</p>
    </header>
  )
}