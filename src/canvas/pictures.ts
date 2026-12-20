// Pictures picked from this computer stay in this browser: a board names
// one as "local:<key>" and the picture itself is kept here. A board opened
// in another browser simply shows the block's own picture in its place.

const prefix = "local:"
const isLocal = (value: string) => value.startsWith(prefix)

function store(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("antonio-canvas", 1)
    request.onupgradeneeded = () => request.result.createObjectStore("pictures")
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

// Keeps a picture and gives back the value a board holds for it.
async function keepPicture(file: Blob): Promise<string> {
  const key = crypto.randomUUID().slice(0, 8)
  const db = await store()
  await new Promise<void>((resolve, reject) => {
    const put = db.transaction("pictures", "readwrite").objectStore("pictures").put(file, key)
    put.onsuccess = () => resolve()
    put.onerror = () => reject(put.error)
  })
  return `${prefix}${key}`
}

// An address this page can show for a kept picture, or nothing when it is
// not in this browser.
async function showPicture(value: string): Promise<string | undefined> {
  try {
    const db = await store()
    const blob = await new Promise<Blob | undefined>((resolve, reject) => {
      const get = db.transaction("pictures").objectStore("pictures").get(value.slice(prefix.length))
      get.onsuccess = () => resolve(get.result as Blob | undefined)
      get.onerror = () => reject(get.error)
    })
    return blob ? URL.createObjectURL(blob) : undefined
  } catch {
    return undefined
  }
}

export { isLocal, keepPicture, showPicture }
