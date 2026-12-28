import test from 'node:test'
import assert from 'node:assert/strict'
import {illustrations} from '../engine/illustrations.js'
import {openLibrary,validSettings} from '../engine/storage.js'

test('old profile keeps volume and gains separate G4 sound levels', t => {
  const settings = {volume:0.4, muted:true, hints:false, speed:1}
  const profile = {settings, schemaVersion:1, contentVersion:'1.0.0', read:[], album:{}}
  t.after(() => { delete globalThis.window })
  globalThis.window = {localStorage: {
    getItem: key => key === 'after-the-bell:v1:profile' ? JSON.stringify(profile) : null
  }}
  const lib = openLibrary({}, assert.fail)
  assert.deepEqual(lib.profile.settings, {
    ...settings, musicVolume:0.62, voiceVolume:1, ambientVolume:0.5, sfxVolume:0.78
  })
  assert.equal(validSettings({...settings,voiceVolume:1.1}),false)
})

test('G4 loads an intro, a background and each distinct actor once', () => {
  const path = id => './media/cel/approved/' + id + '.1234567890abcdef.webp'
  const shot = {scene:'C01', from:0, to:1, path:path('room'), shot:{introPath:path('intro')},
    actors:[{src:path('one')},{src:path('two')},{src:path('one')}]}
  const requests=[]
  const select = illustrations([shot], () => true, async url => { requests.push(url); return true })
  select({scene:'C01',line:0,choices:{}}, () => {})
  assert.deepEqual(requests,['intro','room','one','two'].map(path))
  assert.throws(() => illustrations([{...shot,actors:[{src:'../bad.webp'}]}], () => true))
})
