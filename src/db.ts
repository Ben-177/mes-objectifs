import Dexie, { type EntityTable } from 'dexie'

export interface Objectif {
  id: number
  titre: string
  categorie: string
  progression: number
  etapes?: Etape[]
}

export const db = new Dexie('mes-objectifs') as Dexie & {
  objectifs: EntityTable<Objectif, 'id'>
}
db.version(1).stores({ objectifs: '++id' })

export interface Etape {
  id: number
  texte: string
  faite: boolean
  date?: string
  heure?: string
}

export interface Tache {
  id: number
  titre: string
  categorie: string
  heure: string
  date: string
  faite: boolean
}

export const dbTaches = db as typeof db & { taches: EntityTable<Tache, 'id'> }
db.version(2).stores({ taches: '++id, date' })

export const aujourdhui = () => new Date().toLocaleDateString('en-CA')

export async function sauverEtapes(id: number, etapes: Etape[]) {
  const faites = etapes.filter((e) => e.faite).length
  const progression = etapes.length ? Math.round((faites / etapes.length) * 100) : 0
  await db.objectifs.update(id, { etapes, progression })
}