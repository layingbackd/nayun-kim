import {defineField, defineType} from 'sanity'

export const localeString = defineType({
  name: 'localeString',
  title: '한국어 / English',
  type: 'object',
  fields: [
    defineField({name: 'ko', title: '한국어', type: 'string'}),
    defineField({name: 'en', title: 'English', type: 'string'}),
  ],
})

export const localeText = defineType({
  name: 'localeText',
  title: '한국어 / English',
  type: 'object',
  fields: [
    defineField({name: 'ko', title: '한국어', type: 'text', rows: 6}),
    defineField({name: 'en', title: 'English', type: 'text', rows: 6}),
  ],
})
