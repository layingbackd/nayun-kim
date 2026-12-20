import {createReadStream} from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {getCliClient} from 'sanity/cli'
import content from '../../data/content.json' with {type: 'json'}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const client = getCliClient({apiVersion: '2026-02-01'})

async function uploadImage(publicPath) {
  const filename = path.basename(publicPath)
  const filePath = path.join(root, 'public', filename)
  const asset = await client.assets.upload('image', createReadStream(filePath), {filename})
  return {
    _type: 'image',
    asset: {_type: 'reference', _ref: asset._id},
  }
}

function withKeys(items, prefix) {
  return items.map((item, index) => ({_key: `${prefix}-${index}`, ...item}))
}

const [poster, photo, music1, music2, music3, live1, live2] = await Promise.all([
  uploadImage(content.home.poster),
  uploadImage(content.about.photo),
  uploadImage(content.music.slides[0].image),
  uploadImage(content.music.slides[1].image),
  uploadImage(content.music.slides[2].image),
  uploadImage(content.live.items[0].image),
  uploadImage(content.live.items[1].image),
])

const musicImages = [music1, music2, music3]
const liveImages = [live1, live2, music2]

const docs = [
  {
    _id: 'siteSettings',
    _type: 'siteSettings',
    ...content.site,
  },
  {
    _id: 'homePage',
    _type: 'homePage',
    video: content.home.video,
    poster,
    releaseTitle: content.home.releaseTitle,
    listenLabel: content.home.listenLabel,
    listenUrl: content.home.listenUrl,
    bio: content.home.bio,
  },
  {
    _id: 'aboutPage',
    _type: 'aboutPage',
    name: content.about.name,
    location: content.about.location,
    role: content.about.role,
    photo,
    bio: content.about.bio,
    discography: content.about.discography,
    interviews: withKeys(content.about.interviews, 'interview'),
  },
  {
    _id: 'musicPage',
    _type: 'musicPage',
    listenLabel: content.music.listenLabel,
    moreLabel: content.music.moreLabel,
    slides: content.music.slides.map((slide, index) => ({
      _key: `slide-${index}`,
      image: musicImages[index],
      title: slide.title,
      listenUrl: slide.listenUrl,
    })),
  },
  {
    _id: 'musicDetail',
    _type: 'musicDetail',
    title: content.musicDetail.title,
    credits: withKeys(content.musicDetail.credits, 'credit'),
    quote: content.musicDetail.quote,
    body: content.musicDetail.body,
  },
  {
    _id: 'livePage',
    _type: 'livePage',
    title: content.live.title,
    meta: content.live.meta,
    items: content.live.items.map((item, index) => ({
      _key: `live-${index}`,
      image: liveImages[index],
      title: item.title,
      youtube: item.youtube,
    })),
  },
  {
    _id: 'contactPage',
    _type: 'contactPage',
    ...content.contact,
  },
]

const transaction = docs.reduce((tx, doc) => tx.createOrReplace(doc), client.transaction())
await transaction.commit()
console.log(`Seeded ${docs.length} documents into ${client.config().projectId}`)
