import {createReadStream} from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {getCliClient} from 'sanity/cli'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const client = getCliClient({apiVersion: '2026-02-01'})

async function uploadFile(filename) {
  const asset = await client.assets.upload('file', createReadStream(path.join(root, 'public', filename)), {
    filename,
  })
  return {
    _type: 'file',
    asset: {_type: 'reference', _ref: asset._id},
  }
}

const [logoHomeFile, logoInnerFile, ring1, ring2, ring3] = await Promise.all([
  uploadFile('logo.svg'),
  uploadFile('logo-red.svg'),
  uploadFile('ring.svg'),
  uploadFile('ring1.svg'),
  uploadFile('ring3.svg'),
])

const site = await client.getDocument('siteSettings')
const contact = await client.getDocument('contactPage')

await client
  .transaction()
  .patch('siteSettings', (patch) => patch.set({logoHomeFile, logoInnerFile}))
  .patch('musicPage', (patch) => patch.setIfMissing({moreUrl: '/music-detail'}))
  .patch('livePage', (patch) => patch.set({ring1, ring2, ring3}))
  .patch('contactPage', (patch) =>
    patch.set({
      email: contact?.email || site?.email || 'hello@nayunkim.com',
      snsUrl: contact?.snsUrl || site?.instagram || 'https://www.instagram.com/',
    }),
  )
  .createOrReplace({
    _id: 'menuPage',
    _type: 'menuPage',
    items: [
      {_key: 'about', label: 'About', href: '/about'},
      {_key: 'music', label: 'Music', href: '/music'},
      {_key: 'live', label: 'Live & Performance', href: '/live'},
      {_key: 'epk', label: 'EPK / Press Kit', href: '/about#press'},
      {_key: 'contact', label: 'Contact', href: '/contact'},
    ],
  })
  .commit()

console.log('Patched admin content')
