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
}