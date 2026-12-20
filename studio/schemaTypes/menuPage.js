import {MenuIcon} from '@sanity/icons/Menu'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const menuPage = defineType({
  name: 'menuPage',
  title: '메뉴',
  type: 'document',
  icon: MenuIcon,
  fields: [
    defineField({
      name: 'items',
      title: '메뉴 항목',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', title: '이름', type: 'localeString', validation: (rule) => rule.required()}),
            defineField({name: 'href', title: '링크', type: 'string', validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'label.ko', subtitle: 'href'}},
        }),
      ],
    }),
  ],
})
