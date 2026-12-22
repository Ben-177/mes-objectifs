export const langue = localStorage.getItem('langue') ?? 'fr'
export const t = (fr: string, en: string) => (langue === 'en' ? en : fr)

export function changerLangue(l: string) {
  localStorage.setItem('langue', l)
  location.reload()
}

export const lireProfil = () => ({
  nom: localStorage.getItem('nom') ?? 'Ben',
  photo: localStorage.getItem('photo'),
})