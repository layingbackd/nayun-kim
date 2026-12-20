import {readFile} from 'node:fs/promises'
import path from 'node:path'
import {cookies} from 'next/headers'
import {localizeContent, normalizeLang} from '@/lib/locale'
import {sanityClient} from '@/lib/sanity'

const DEFAULT_MENU = [
  {href: '/about', label: {ko: '소개', en: 'About'}},
  {href: '/music', label: {ko: '음악', en: 'Music'}},
  {href: '/live', label: {ko: '라이브', en: 'Live & Performance'}},
  {href: '/about#press', label: {ko: 'EPK / 프레스킷', en: 'EPK / Press Kit'}},
  {href: '/contact', label: {ko: '연락', en: 'Contact'}},
]

const CONTENT_QUERY = `{
  "site": *[_id == "siteSettings"][0]{
    name, email, instagram, spotify, appleMusic, youtube,
    "logoHome": coalesce(logoHomeFile.asset->url, logoHome),
    "logoInner": coalesce(logoInnerFile.asset->url, logoInner)
  },
  "menu": *[_id == "menuPage"][0]{
    items[]{_key, label, href}
  },
  "home": *[_id == "homePage"][0]{
    releaseTitle, listenLabel, listenUrl, bio,
    "video": coalesce(videoFile.asset->url, video),
    "poster": poster.asset->url
  },
  "about": *[_id == "aboutPage"][0]{
    name, location, role, bio, discography,
    discographyTitle, interviewTitle, businessTitle,
    "photo": photo.asset->url,
    interviews[]{_key, label, url}
  },
  "music": *[_id == "musicPage"][0]{
    listenLabel, moreLabel, moreUrl,
    slides[]{_key, title, listenUrl, "image": image.asset->url}
  },
  "musicDetail": *[_id == "musicDetail"][0]{
    title, quote, body,
    credits[]{_key, label, value}
  },
  "live": *[_id == "livePage"][0]{
    title, meta,
    "ring1": ring1.asset->url,
    "ring2": ring2.asset->url,
    "ring3": ring3.asset->url,
    items[]{_key, title, youtube, "image": image.asset->url}
  },
  "contact": *[_id == "contactPage"][0]{
    emailLabel, email, snsLabel, snsText, snsUrl
  }
}`

async function getLocalContent() {
  const file = path.join(process.cwd(), 'data', 'content.json')
  const raw = await readFile(file, 'utf8')
  return JSON.parse(raw)
}

function withDefaults(data) {
  return {
    ...data,
    menu: data.menu?.items?.length ? data.menu.items : DEFAULT_MENU,
    music: {
      ...data.music,
      moreUrl: data.music?.moreUrl || '/music-detail',
    },
    home: {
      ...data.home,
      poster: data.home?.poster || '/poster.jpg',
    },
    live: {
      ...data.live,
      ring1: data.live?.ring1 || '/ring.svg',
      ring2: data.live?.ring2 || '/ring1.svg',
      ring3: data.live?.ring3 || '/ring3.svg',
    },
    contact: {
      ...data.contact,
      email: data.contact?.email || data.site?.email,
      snsUrl: data.contact?.snsUrl || data.site?.instagram,
    },
  }
}

export async function getLang() {
  const store = await cookies()
  return normalizeLang(store.get('lang')?.value)
}

export async function getContent() {
  const lang = await getLang()
  try {
    const data = await sanityClient.fetch(CONTENT_QUERY)
    if (data?.site && data?.home && data?.about && data?.music && data?.live && data?.contact) {
      return localizeContent(withDefaults(data), lang)
    }
  } catch (error) {
    console.error('Sanity content fetch failed', error)
  }
  return localizeContent(withDefaults(await getLocalContent()), lang)
}

export function youtubeId(value) {
  const text = String(value || '').trim()
  if (!text) return ''
  const match = text.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/)
  if (match) return match[1]
  return /^[A-Za-z0-9_-]{11}$/.test(text) ? text : ''
}
