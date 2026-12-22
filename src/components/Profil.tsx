import { useState, type ChangeEvent } from 'react'
import { lireProfil, t } from './preferences'

export default function Profil() {
  const [profil, setProfil] = useState(lireProfil)

  async function choisirPhoto(e: ChangeEvent<HTMLInputElement>) {
    const fichier = e.target.files?.[0]
    if (!fichier) return
    const image = await createImageBitmap(fichier)
    const cote = Math.min(image.width, image.height)
    const toile = document.createElement('canvas')
    toile.width = toile.height = 128
    toile.getContext('2d')!.drawImage(image,
      (image.width - cote) / 2, (image.height - cote) / 2, cote, cote, 0, 0, 128, 128)
    const photo = toile.toDataURL('image/jpeg')
    localStorage.setItem('photo', photo)
    setProfil({ ...profil, photo })
  }

  return (
    <div className="mt-6 space-y-2 rounded-xl bg-carte p-4">
      <h2 className="font-semibold">{t('Moi', 'Me')}</h2>
      {profil.photo && <img src={profil.photo} alt="" className="h-16 w-16 rounded-full" />}
      <input value={profil.nom} aria-label={t('Nom', 'Name')}
        onChange={(e) => {
          localStorage.setItem('nom', e.target.value)
          setProfil({ ...profil, nom: e.target.value })
        }}
        className="w-full rounded-xl bg-fond p-3" />
      <input type="file" accept="image/*" onChange={choisirPhoto} className="text-sm" />
    </div>
  )
}