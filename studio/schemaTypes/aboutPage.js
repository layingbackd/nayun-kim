import {UserIcon} from '@sanity/icons/User'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({name: 'name', title: '이름', type: 'string'}),
    defineField({name: 'location', title: '지역', type: 'string'}),
    defineField({name: 'role', title: '역할', type: 'string'}),
    defineField({
      name: 'photo',
      title: '사진',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({name: 'bio', title: '소개', type: 'text', rows: 8}),
    defineField({
      name: 'discography',
      title: '디스코그래피',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'interviews',
      title: '인터뷰',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', title: '제목', type: 'string'}),
            defineField({name: 'url', title: '링크', type: 'string'}),
          ],
          preview: {select: {title: 'label', subtitle: 'url'}},
        }),
      ],
    }),
  ],
})
