import {CogIcon} from '@sanity/icons/Cog'
import {ControlsIcon} from '@sanity/icons/Controls'
import {DocumentIcon} from '@sanity/icons/Document'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {HomeIcon} from '@sanity/icons/Home'
import {MenuIcon} from '@sanity/icons/Menu'
import {PlayIcon} from '@sanity/icons/Play'
import {UserIcon} from '@sanity/icons/User'

const pageItem = (S, {id, type, title, icon}) =>
  S.listItem()
    .id(id)
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(type).documentId(type).title(title))

export const structure = (S) =>
  S.list()
    .id('root')
    .title('페이지')
    .items([
      pageItem(S, {id: 'home', type: 'homePage', title: '홈', icon: HomeIcon}),
      pageItem(S, {id: 'about', type: 'aboutPage', title: 'About / EPK', icon: UserIcon}),
      pageItem(S, {id: 'music', type: 'musicPage', title: 'Music', icon: PlayIcon}),
      pageItem(S, {id: 'music-detail', type: 'musicDetail', title: 'Music Detail', icon: DocumentIcon}),
      pageItem(S, {id: 'live', type: 'livePage', title: 'Live', icon: ControlsIcon}),
      pageItem(S, {id: 'contact', type: 'contactPage', title: 'Contact', icon: EnvelopeIcon}),
      S.divider(),
      pageItem(S, {id: 'menu', type: 'menuPage', title: '메뉴', icon: MenuIcon}),
      pageItem(S, {id: 'settings', type: 'siteSettings', title: '사이트 설정', icon: CogIcon}),
    ])
