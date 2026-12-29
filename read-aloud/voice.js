// Reads text aloud with a natural voice, on this computer (Piper voices in WebAssembly). Its own thread.
//   { fetch: id }           get the voice once and keep it. Answers { percent } on the way, then { have: id }
//   { ask: id }             is it here already? Answers { have: id } or { missing: id }
//   { n, id, text, pace }   answers { n, sound, rate }; pace 1 is normal, 2 is twice as slow
import * as ort from './ort.wasm.min.mjs'
import { phonemize } from './phonemizer.js'
import { fetchFile } from './fetch.js'

// the files are in a release of Peach's own public repo; an address of its own for each set of files
let from = 'https://github.com/NVYLO-com/peach-browser/releases/download/voices-1/'
// size, checksum, how much the voice may vary its rhythm
const VOICES = {
  linda: [63531379, '6f52a751e2349abe7a76735eb09dc1875298c77ea2342ffd2fef79ff81b87f22', 0.333],
  norman: [63531379, 'b9739443232a80a59c7d18810dd856899bf16a7964725f5ab81ea49b1351cb71', 0.8],
}
const KEEP = 'peach-voices-1', key = (id) => `https://voices.invalid/${id}`, RATE = 22050
const IDS = {" ":3,"!":4,"\"":150,"#":149,"$":2,"'":5,"(":6,")":7,",":8,"-":9,".":10,"0":130,"1":131,"2":132,"3":133,"4":134,"5":135,"6":136,"7":137,"8":138,"9":139,":":11,";":12,"?":13,"X":156,"^":1,"_":0,"a":14,"b":15,"c":16,"d":17,"e":18,"f":19,"g":154,"h":20,"i":21,"j":22,"k":23,"l":24,"m":25,"n":26,"o":27,"p":28,"q":29,"r":30,"s":31,"t":32,"u":33,"v":34,"w":35,"x":36,"y":37,"z":38,"æ":39,"ç":40,"ð":41,"ø":42,"ħ":43,"ŋ":44,"œ":45,"ǀ":46,"ǁ":47,"ǂ":48,"ǃ":49,"ɐ":50,"ɑ":51,"ɒ":52,"ɓ":53,"ɔ":54,"ɕ":55,"ɖ":56,"ɗ":57,"ɘ":58,"ə":59,"ɚ":60,"ɛ":61,"ɜ":62,"ɞ":63,"ɟ":64,"ɠ":65,"ɡ":66,"ɢ":67,"ɣ":68,"ɤ":69,"ɥ":70,"ɦ":71,"ɧ":72,"ɨ":73,"ɪ":74,"ɫ":75,"ɬ":76,"ɭ":77,"ɮ":78,"ɯ":79,"ɰ":80,"ɱ":81,"ɲ":82,"ɳ":83,"ɴ":84,"ɵ":85,"ɶ":86,"ɸ":87,"ɹ":88,"ɺ":89,"ɻ":90,"ɽ":91,"ɾ":92,"ʀ":93,"ʁ":94,"ʂ":95,"ʃ":96,"ʄ":97,"ʈ":98,"ʉ":99,"ʊ":100,"ʋ":101,"ʌ":102,"ʍ":103,"ʎ":104,"ʏ":105,"ʐ":106,"ʑ":107,"ʒ":108,"ʔ":109,"ʕ":110,"ʘ":111,"ʙ":112,"ʛ":113,"ʜ":114,"ʝ":115,"ʟ":116,"ʡ":117,"ʢ":118,"ʦ":155,"ʰ":145,"ʲ":119,"ˈ":120,"ˌ":121,"ː":122,"ˑ":123,"˞":124,"ˤ":146,"̃":141,"̧":140,"̩":144,"̪":142,"̯":143,"̺":152,"̻":153,"β":125,"ε":147,"θ":126,"χ":127,"ᵻ":128,"↑":151,"↓":148,"ⱱ":129}
const here = (f) => new URL(f, import.meta.url).href
ort.env.wasm.wasmPaths = { mjs: here('ort-wasm-simd-threaded.mjs'), wasm: here('ort-wasm-simd-threaded.wasm') }
ort.env.wasm.numThreads = 1

const kept = async (id) => (await caches.open(KEEP)).match(key(id))
async function get(id) {
  if (await kept(id)) return
  const [size, want] = VOICES[id]; let shown = -1
  const all = await fetchFile(`${from}${id}.onnx`, size, want, 'The voice', (n) => { const p = Math.floor(n / size * 100); if (p !== shown) postMessage({ percent: shown = p }) })
  await (await caches.open(KEEP)).put(key(id), new Response(all))
}
let now // the voice that is in memory: one at a time
async function voice(id) {
  if (now?.id === id) return now.s
  const r = await kept(id); if (!r) throw new Error('The voice is not here yet.')
  await now?.s.release(); now = null
  const s = await ort.InferenceSession.create(new Uint8Array(await r.arrayBuffer()), { executionProviders: ['wasm'] }); now = { id, s }; return s
}
const MARKS = /([\s]*[;:,.!?¡¿—…"«»“”()]+[;:,.!?¡¿—…"«»“”()\s]*)/
async function sounds(text) {
  let all = ''
  for (const p of text.split(MARKS)) all += !p || MARKS.test(p) ? p : (await phonemize(p, 'en')).join(' ').trim()
  return all.trim().normalize('NFD')
}
async function say(id, text, pace) {
  const s = await voice(id), ids = [IDS['^'], IDS._]
  for (const c of await sounds(text)) if (c in IDS) ids.push(IDS[c], IDS._)
  if (ids.length < 5) return new Float32Array(0)
  ids.push(IDS.$)
  const r = await s.run({ input: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length]), input_lengths: new ort.Tensor('int64', [BigInt(ids.length)], [1]), scales: new ort.Tensor('float32', [0.667, pace, VOICES[id][2]], [3]) })
  const a = Float32Array.from(r[s.outputNames[0]].data); let top = 0; for (const v of a) top = Math.max(top, Math.abs(v))
  const g = Math.min(2, 0.8 / (top || 1)); for (let i = 0; i < a.length; i++) a[i] *= g // all sentences equally loud
  return a
}
let turn = Promise.resolve(), over = 0
onmessage = ({ data: m }) => {
  if (m.from) { from = m.from; return } // the tests bring their own files; the checksums still have to fit
  if (m.drop) { over = m.drop; return } // everything asked before is not needed any more
  turn = turn.then(async () => {
    try {
      if (m.ask) return postMessage(await kept(m.ask) ? { have: m.ask } : { missing: m.ask })
      if (m.fetch) { await get(m.fetch); return postMessage({ have: m.fetch }) }
      await new Promise((r) => setTimeout(r)) // a "drop" that came in meanwhile is heard first
      if (m.n <= over) return postMessage({ n: m.n, sound: null })
      const sound = await say(m.id, m.text, m.pace); postMessage({ n: m.n, sound, rate: RATE }, [sound.buffer])
    } catch (e) { postMessage({ n: m.n, error: e.message || String(e) }) }
  })
}
