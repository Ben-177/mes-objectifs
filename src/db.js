import Dexie from 'dexie'

export const db = new Dexie('mes-objectifs')
db.version(1).stores({ objectifs: '++id' })