import { type ChangeEvent } from 'react'
import { db, aujourdhui } from '../db'
import Profil from './Profil';
import { langue, changerLangue, t } from './preferences';

const themes = [['light', 'Clair'], ['dark', 'Sombre'], ['auto', 'Auto']]

export default function Reglages({ theme, choisirTheme }: { theme: string; choisirTheme: (t: string) => void }) {
  async function exporter() {
    const donnees = JSON.stringify(await db.objectifs.toArray(), null, 2)
    const url = URL.createObjectURL(new Blob([donnees], { type: 'application/json' }))
    const lien = document.createElement('a')
    lien.href = url
    lien.download = `objectifs-${aujourdhui()}.json`
    lien.click()
    URL.revokeObjectURL(url)
  }

  async function importer(e: ChangeEvent<HTMLInputElement>) {
    const champ = e.target
    const fichier = champ.files?.[0]
    if (!fichier) return
    try {
      const liste = JSON.parse(await fichier.text())
      if (!Array.isArray(liste)) throw new Error('Format invalide')
      if (confirm('Remplacer tous tes objectifs par ceux du fichier ?')) {
        await db.transaction('rw', db.objectifs, async () => {
          await db.objectifs.clear()
          await db.objectifs.bulkAdd(liste)
        })
        alert('Données restaurées.')
      }
    } catch {
      alert('Ce fichier ne peut pas être importé.')
    }
    champ.value = ''
  }

  return (
    <section>
      <h1 className="text-2xl font-bold">Réglages</h1>
      <Profil />
      <h2 className="mt-6 mb-2 font-semibold">Thème</h2>
      <div className="flex gap-2">
        {themes.map(([valeur, nom]) => (
          <button key={valeur} onClick={() => choisirTheme(valeur)}
            className={`rounded-full px-4 py-2 ${theme === valeur ? 'bg-accent text-sur-accent' : 'bg-carte'}`}>
            {nom}
          </button>
        ))}
      </div>

      <h2 className="mt-6 mb-2 font-semibold">Mes données</h2>
      <button onClick={exporter} className="w-full rounded-xl bg-carte p-3">Exporter</button>
      <label className="mt-2 block rounded-xl bg-carte p-3">
        Importer
        <input type="file" accept=".json" onChange={importer} className="mt-2 block text-sm" />
      </label>
        <h2 className="mt-6 mb-2 font-semibold">{t('Langue', 'Language')}</h2>
        <select value={langue} onChange={(e) => changerLangue(e.target.value)}
            className="w-full rounded-xl bg-carte p-3">
            <option value="fr">Français</option>
            <option value="en">English</option>
        </select>

    </section>
  )
}