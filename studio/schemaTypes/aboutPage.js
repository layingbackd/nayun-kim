import {UserIcon} from '@sanity/icons/User'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({name: 'name', title: '이름', type: 'localeString'}),
    defineField({name: 'location', title: '지역', type: 'localeString'}),
    defineField({name: 'role', title: '역할', type: 'localeString'}),
    defineField({
      name: 'photo',
      title: '사진',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({name: 'bio', title: '소개', type: 'localeText'}),
    defineField({name: 'discographyTitle', title: '디스코그래피 제목', type: 'localeString'}),
    defineField({
      name: 'discography',
      title: '디스코그래피',
      type: 'array',
      of: [defineArrayMember({type: 'localeString'})],
    }),
    defineField({name: 'interviewTitle', title: '인터뷰 제목', type: 'localeString'}),
    defineField({
      name: 'interviews',
      title: '인터뷰',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', title: '제목', type: 'localeString'}),
            defineField({name: 'url', title: '링크', type: 'string'}),
          ],
          preview: {select: {title: 'label.ko', subtitle: 'url'}},
        }),
      ],
    }),
    defineField({name: 'businessTitle', title: '비즈니스 제목', type: 'localeString'}),
  ],
})
