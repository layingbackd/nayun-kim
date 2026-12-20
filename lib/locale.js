export const LANGS = ['ko', 'en']

export function normalizeLang(value) {
  return value === 'en' ? 'en' : 'ko'
}

export function t(value, lang) {
  if (value == null) return ''
  if (typeof value === 'string' || typeof value === 'number') return String(value)
  if (typeof value === 'object') {
    return value[lang] || value.ko || value.en || ''
  }
  return ''
}

export function localizeContent(data, lang) {
  const L = (value) => t(value, lang)

  return {
    ...data,
    menu: (data.menu || []).map((item) => ({
      ...item,
      label: L(item.label),
    })),
    home: {
      ...data.home,
      releaseTitle: L(data.home?.releaseTitle),
      listenLabel: L(data.home?.listenLabel),
      bio: L(data.home?.bio),
    },
    about: {
      ...data.about,
      name: L(data.about?.name),
      location: L(data.about?.location),
      role: L(data.about?.role),
      bio: L(data.about?.bio),
      discographyTitle: L(data.about?.discographyTitle) || (lang === 'en' ? 'Discography' : '디스코그래피'),
      interviewTitle: L(data.about?.interviewTitle) || (lang === 'en' ? 'Interview' : '인터뷰'),
      businessTitle: L(data.about?.businessTitle) || (lang === 'en' ? 'Business' : '비즈니스'),
      discography: (data.about?.discography || []).map((item) => L(item)),
      interviews: (data.about?.interviews || []).map((item) => ({
        ...item,
        label: L(item.label),
      })),
    },
    music: {
      ...data.music,
      listenLabel: L(data.music?.listenLabel),
      moreLabel: L(data.music?.moreLabel),
      slides: (data.music?.slides || []).map((slide) => ({
        ...slide,
        title: L(slide.title),
      })),
    },
    musicDetail: {
      ...data.musicDetail,
      title: L(data.musicDetail?.title),
      quote: L(data.musicDetail?.quote),
      body: L(data.musicDetail?.body),
      credits: (data.musicDetail?.credits || []).map((item) => ({
        ...item,
        label: L(item.label),
        value: L(item.value),
      })),
    },
    live: {
      ...data.live,
      title: L(data.live?.title),
      meta: L(data.live?.meta),
      items: (data.live?.items || []).map((item) => ({
        ...item,
        title: L(item.title),
      })),
    },
    contact: {
      ...data.contact,
      emailLabel: L(data.contact?.emailLabel),
      snsLabel: L(data.contact?.snsLabel),
      snsText: L(data.contact?.snsText),
    },
  }
}

export const UI = {
  ko: {
    menu: '메뉴',
    close: '닫기',
    menuClose: '닫기',
  },
  en: {
    menu: 'MENU',
    close: 'CLOSE',
    menuClose: 'Close',
  },
}
