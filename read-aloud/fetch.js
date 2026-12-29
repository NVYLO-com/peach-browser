// Fetches one file of a known size and checksum. A connection that breaks or stands still is taken up again where it was.
export async function fetchFile(url, size, want, name, step = () => {}, still = 20000) {
  const parts = []; let n = 0
  for (let tries = 0; n < size; tries++) {
    const stop = new AbortController(); let t; const wait = () => { clearTimeout(t); t = setTimeout(() => stop.abort(), still) }, before = n
    try {
      wait(); const r = await fetch(url, { credentials: 'omit', signal: stop.signal, ...(n && { headers: { range: `bytes=${n}-` } }) })
      if (!r.ok) throw Object.assign(new Error(`${name} could not be fetched (${r.status}).`), { final: r.status < 500 })
      if (n && r.status !== 206) { parts.length = 0; n = 0 } // it sends everything again
      for (const s = r.body.getReader(); ;) { const { done, value } = await s.read(); if (done) break; wait(); n += value.length; if (n > size) throw Object.assign(new Error(`${name} is damaged.`), { final: true }); parts.push(value); step(n) }
      if (n < size) throw new Error('cut off')
    } catch (e) {
      if (n > before) tries = 0 // it gets on
      if (e.final) throw e
      if (tries >= 3) throw new Error(`No connection. ${name} could not be fetched.`)
      await new Promise((r) => setTimeout(r, 1000 * (tries + 1)))
    } finally { clearTimeout(t) }
  }
  const all = await new Blob(parts).arrayBuffer(), sum = [...new Uint8Array(await crypto.subtle.digest('SHA-256', all))].map((b) => b.toString(16).padStart(2, '0')).join('')
  if (sum !== want) throw new Error(`${name} is damaged.`)
  return all
}
