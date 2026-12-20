import {HomeIcon} from '@sanity/icons/Home'
import {defineField, defineType} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: '홈',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'video',
      title: '배경 영상 주소',
      type: 'string',
      description: '파일 경로 또는 YouTube 주소. 예: /video/NFE_MV_A_submissions.mp4',
    }),
    defineField({
      name: 'poster',
      title: '배경 포스터',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({name: 'releaseTitle', title: '릴리스 제목', type: 'string'}),
    defineField({name: 'listenLabel', title: '듣기 버튼 문구', type: 'string'}),
    defineField({name: 'listenUrl', title: '듣기 링크', type: 'url'}),
    defineField({name: 'bio', title: '소개', type: 'text', rows: 4}),
  ],
})
