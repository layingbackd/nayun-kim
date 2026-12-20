import {CogIcon} from '@sanity/icons/Cog'
import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: '사이트 설정',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({name: 'name', title: '이름', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'email', title: '이메일', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'instagram', title: 'Instagram', type: 'url'}),
    defineField({name: 'spotify', title: 'Spotify', type: 'url'}),
    defineField({name: 'appleMusic', title: 'Apple Music', type: 'url'}),
    defineField({name: 'youtube', title: 'YouTube', type: 'url'}),
    defineField({
      name: 'logoHomeFile',
      title: '홈 로고',
      type: 'file',
      options: {accept: 'image/svg+xml,image/png,image/jpeg,image/webp'},
    }),
    defineField({
      name: 'logoInnerFile',
      title: '내부 페이지 로고',
      type: 'file',
      options: {accept: 'image/svg+xml,image/png,image/jpeg,image/webp'},
    }),
    defineField({
      name: 'logoHome',
      title: '홈 로고 경로',
      type: 'string',
      description: '파일을 올리지 않았을 때 사용합니다. 예: /logo.svg',
    }),
    defineField({
      name: 'logoInner',
      title: '내부 페이지 로고 경로',
      type: 'string',
      description: '파일을 올리지 않았을 때 사용합니다. 예: /logo-red.svg',
    }),
  ],
})
