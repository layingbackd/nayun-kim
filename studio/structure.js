import {CogIcon} from '@sanity/icons/Cog'
import {ControlsIcon} from '@sanity/icons/Controls'
import {DocumentIcon} from '@sanity/icons/Document'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {HomeIcon} from '@sanity/icons/Home'
import {PlayIcon} from '@sanity/icons/Play'
import {UserIcon} from '@sanity/icons/User'

const singleton = (S, type, title, icon) =>
  S.listItem()
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(type).documentId(type).title(title))

export const structure = (S) =>
  S.list()
    .title('콘텐츠')
    .items([
      singleton(S, 'siteSettings', '사이트 설정', CogIcon),
      singleton(S, 'homePage', '홈', HomeIcon),
      singleton(S, 'aboutPage', 'About', UserIcon),
      singleton(S, 'musicPage', 'Music', PlayIcon),
      singleton(S, 'musicDetail', 'Music Detail', DocumentIcon),
      singleton(S, 'livePage', 'Live', ControlsIcon),
      singleton(S, 'contactPage', 'Contact', EnvelopeIcon),
    ])
