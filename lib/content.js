import {readFile} from 'node:fs/promises'
import path from 'node:path'
import {sanityClient} from '@/lib/sanity'

const CONTENT_QUERY = `{
  "site": *[_id == "siteSettings"][0]{
    name, email, instagram, spotify, appleMusic, youtube, logoHome, logoInner
  },
  "home": *[_id == "homePage"][0]{
    video, releaseTitle, listenLabel, listenUrl, bio,
    "poster": poster.asset->url
  },
  "about": *[_id == "aboutPage"][0]{
    name, location, role, bio, discography,
    "photo": photo.asset->url,
    interviews[]{_key, label, url}
  },
  "music": *[_id == "musicPage"][0]{
    listenLabel, moreLabel,
    slides[]{_key, title, listenUrl, "image": image.asset->url}
  },
  "musicDetail": *[_id == "musicDetail"][0]{
    title, quote, body,
    credits[]{_key, label, value}
  },
  "live": *[_id == "livePage"][0]{
    title, meta,
    items[]{_key, title, youtube, "image": image.asset->url}
  },
  "contact": *[_id == "contactPage"][0]{
    emailLabel, snsLabel, snsText
  }
}`

async function getLocalContent() {
  const file = path.join(process.cwd(), 'data', 'content.json')
  const raw = await readFile(file, 'utf8')
  return JSON.parse(raw)
}

export async function getContent() {
  try {
    const data = await sanityClient.fetch(CONTENT_QUERY)
    if (data?.site && data?.home && data?.about && data?.music && data?.live && data?.contact) {
      return data
    }
  } catch (error) {
    console.error('Sanity content fetch failed', error)
  }
  return getLocalContent()
}

export function youtubeId(value) {
  const text = String(value || '').trim()
  if (!text) return ''
  const match = text.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/)
  if (match) return match[1]
  return /^[A-Za-z0-9_-]{11}$/.test(text) ? text : ''
}
