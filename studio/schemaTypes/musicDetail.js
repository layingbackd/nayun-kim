import {DocumentIcon} from '@sanity/icons/Document'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const musicDetail = defineType({
  name: 'musicDetail',
  title: 'Music Detail',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({name: 'title', title: '제목', type: 'string'}),
    defineField({
      name: 'credits',
      title: '크레딧',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', title: '항목', type: 'string'}),
            defineField({name: 'value', title: '내용', type: 'string'}),
          ],
          preview: {select: {title: 'label', subtitle: 'value'}},
        }),
      ],
    }),
    defineField({name: 'quote', title: '인용', type: 'text', rows: 3}),
    defineField({name: 'body', title: '본문', type: 'text', rows: 16}),
  ],
})
