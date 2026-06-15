import { openDB as idbOpenDB } from 'idb'

const DB_NAME = 'wandermap-db'
const DB_VERSION = 1
const STORE_NAME = 'images'

let dbPromise = null

export function openDB() {
  if (!dbPromise) {
    dbPromise = idbOpenDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' })
        }
      },
    })
  }
  return dbPromise
}

export async function saveImage(id, dataUrl) {
  const db = await openDB()
  await db.put(STORE_NAME, { id, dataUrl })
}

export async function getImage(id) {
  const db = await openDB()
  const record = await db.get(STORE_NAME, id)
  return record ? record.dataUrl : null
}

export async function deleteImage(id) {
  const db = await openDB()
  await db.delete(STORE_NAME, id)
}
