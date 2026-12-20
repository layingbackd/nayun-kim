import {PlayIcon} from '@sanity/icons/Play'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const musicPage = defineType({
  name: 'musicPage',
  title: 'Music',
  type: 'document',
  icon: PlayIcon,
  fields: [
    defineField({name: 'listenLabel', title: '듣기 버튼 문구', type: 'localeString'}),
    defineField({name: 'moreLabel', title: '더보기 문구', type: 'localeString'}),
    defineField({
      name: 'moreUrl',
      title: '더보기 링크',
      type: 'string',
      description: '예: /music-detail',
    }),
    defineField({
      name: 'slides',
      title: '슬라이드',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'image',
              title: '이미지',
              type: 'image',
              options: {hotspot: true},
            }),
            defineField({name: 'title', title: '제목', type: 'localeString'}),
            defineField({name: 'listenUrl', title: '듣기 링크', type: 'url'}),
          ],
          preview: {select: {title: 'title.ko', media: 'image'}},
        }),
      ],
    }),
  ],
})
