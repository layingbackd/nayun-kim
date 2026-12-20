import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineField, defineType} from 'sanity'

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact',
  type: 'document',
  icon: EnvelopeIcon,
  fields: [
    defineField({name: 'emailLabel', title: '이메일 라벨', type: 'localeString'}),
    defineField({name: 'email', title: '이메일', type: 'string'}),
    defineField({name: 'snsLabel', title: 'SNS 라벨', type: 'localeString'}),
    defineField({name: 'snsText', title: 'SNS 문구', type: 'localeString'}),
    defineField({name: 'snsUrl', title: 'SNS 링크', type: 'url'}),
  ],
})
