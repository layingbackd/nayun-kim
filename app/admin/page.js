import {redirect} from 'next/navigation'

export const metadata = {
  title: '관리자 — Nayun Kim',
}

export default function AdminPage() {
  const studioUrl =
    process.env.NEXT_PUBLIC_SANITY_STUDIO_URL ||
    (process.env.NODE_ENV === 'production'
      ? 'https://nayun-kim.sanity.studio'
      : 'http://localhost:3333')
  redirect(studioUrl)
}
