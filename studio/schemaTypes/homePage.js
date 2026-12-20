import {HomeIcon} from '@sanity/icons/Home'
import {defineField, defineType} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: '홈',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'videoFile',
      title: '배경 영상',
      type: 'file',
      options: {accept: 'video/mp4,video/webm,video/quicktime'},
      description: '메인 뒤에 재생할 영상을 올립니다. MP4를 권장합니다.',
    }),
    defineField({
      name: 'video',
      title: '배경 영상 주소',
      type: 'string',
      description: '파일을 올리지 않았을 때 사용합니다. 예: /video/NFE_MV_A_submissions.mp4',
    }),
    defineField({
      name: 'poster',
      title: '배경 포스터',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({name: 'releaseTitle', title: '릴리스 제목', type: 'localeString'}),
    defineField({name: 'listenLabel', title: '듣기 버튼 문구', type: 'localeString'}),
    defineField({name: 'listenUrl', title: '듣기 링크', type: 'url'}),
    defineField({name: 'bio', title: '소개', type: 'localeText'}),
  ],
})
