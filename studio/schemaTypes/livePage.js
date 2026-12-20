import {ControlsIcon} from '@sanity/icons/Controls'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const livePage = defineType({
  name: 'livePage',
  title: 'Live',
  type: 'document',
  icon: ControlsIcon,
  fields: [
    defineField({name: 'title', title: '제목', type: 'localeString'}),
    defineField({name: 'meta', title: '일시 / 장소', type: 'localeString'}),
    defineField({
      name: 'ring1',
      title: '장식 이미지 1',
      type: 'file',
      options: {accept: 'image/svg+xml,image/png,image/jpeg,image/webp'},
    }),
    defineField({
      name: 'ring2',
      title: '장식 이미지 2',
      type: 'file',
      options: {accept: 'image/svg+xml,image/png,image/jpeg,image/webp'},
    }),
    defineField({
      name: 'ring3',
      title: '장식 이미지 3',
      type: 'file',
      options: {accept: 'image/svg+xml,image/png,image/jpeg,image/webp'},
    }),
    defineField({
      name: 'items',
      title: '공연 영상',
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
            defineField({
              name: 'youtube',
              title: 'YouTube 주소',
              type: 'url',
            }),
          ],
          preview: {select: {title: 'title.ko', media: 'image'}},
        }),
      ],
    }),
  ],
})
