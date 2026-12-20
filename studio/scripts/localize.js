import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2026-02-01'})

const loc = (ko, en) => ({_type: 'localeString', ko, en})
const text = (ko, en) => ({_type: 'localeText', ko, en})

const aboutBioKo =
  '런던을 기반으로 활동하는 싱어송라이터.\nUK Soul, R&B, Neo-soul, Jazz-pop을 넘나들며\n따뜻한 톤과 섬세한 보컬 표현을 선보입니다.\n\n작사·작곡부터 아트워크까지\n창작의 전 과정에 직접 참여하며,\n데뷔 싱글 「NOT FOR EVERYTHING」으로\n자신만의 음악 세계를 펼쳐가고 있습니다.'
const aboutBioEn =
  'A London-based singer-songwriter working across UK Soul, R&B, Neo-soul and Jazz-pop, with a warm tone and delicate vocal expression. From songwriting to artwork, she takes part in every stage of the creative process, and is unfolding her own musical world with the debut single “NOT FOR EVERYTHING”.'

const homeBioEn =
  'Neo-soul vocalist exploring the space between soulful expression, rhythmic melodies and lyrical storytelling.'
const homeBioKo =
  '소울풀한 표현과 리드미컬한 멜로디, 서정적인 이야기 사이를 탐구하는 네오소울 보컬리스트.'

const detailBodyEn = `Not for Everything reflects on the delicate boundary between emotional intimacy and emotional dependence, and the quiet exhaustion of becoming someone else's emotional refuge without ever choosing to be. It explores how trust and affection in close relationships can gradually give way to expectation, until being there for someone begins to feel less like a choice and more like an obligation.

I have never found it particularly easy to share my own feelings with others, and perhaps that has shaped the way I think about emotional intimacy. I believe loving someone should make us more mindful of how we treat them, not give us permission to unload every emotion onto them. This applies to all kinds of relationships, not just romantic ones. Whether between partners, friends or family, closeness should never be mistaken for unlimited emotional availability. There is a difference between allowing someone to share their vulnerabilities and making another person responsible for carrying them.

At its heart, the song challenges the idea that being someone's safe place means having to absorb everything they feel. It is not about withholding affection or rejecting vulnerability, but recognising that we can care deeply for one another while still respecting our individuality. Even the closest relationships need room for both people to have their own emotions, limits and lives. Sometimes, caring for someone also means knowing when to share, when to listen and when to give each other space.

The line “I'm still here, just not for everything” captures the essence of the song. It is not a withdrawal of love, but a reminder that caring for someone should not come at the expense of losing yourself. Ultimately, Not for Everything is about learning that you can love someone wholeheartedly without becoming responsible for their entire emotional world.`

const detailBodyKo = `Not for Everything은 정서적 친밀함과 정서적 의존 사이의 섬세한 경계, 그리고 스스로 선택하지 않은 채 다른 사람의 감정 피난처가 되어 가는 조용한 피로를 이야기합니다. 가까운 관계에서 신뢰와 애정이 점차 기대로 바뀌고, 곁에 있어 주는 일이 선택이라기보다 의무처럼 느껴지기까지의 과정을 그립니다.

저는 제 감정을 다른 사람에게 쉽게 털어놓지 못하는 편이고, 그것이 정서적 친밀함을 바라보는 방식에도 영향을 주었을지 모릅니다. 누군가를 사랑한다는 것은 상대를 대하는 태도를 더 조심스럽게 만드는 일이지, 모든 감정을 쏟아내도 된다는 허락은 아니라고 생각합니다. 이는 연인 관계에만 해당하지 않습니다. 파트너든 친구든 가족이든, 가까움이 끝없는 감정적 가용성으로 오해되어서는 안 됩니다. 누군가의 약한 마음을 나누도록 허락하는 일과, 그 무게를 대신 짊어지게 만드는 일은 다릅니다.

이 곡은 누군가의 안전한 곳이 된다는 말이 그 사람이 느끼는 모든 것을 받아내야 한다는 뜻은 아니라고 말합니다. 애정을 거두거나 약한 모습을 거부하는 이야기가 아니라, 서로를 깊이 아끼면서도 각자의 존재를 존중할 수 있다는 이야기입니다. 가장 가까운 관계에도 두 사람 각자가 자신의 감정과 한계와 삶을 가질 공간이 필요합니다. 누군가를 아낀다는 것은 언제 나누고, 언제 듣고, 언제 서로에게 여유를 줄지 아는 일이기도 합니다.

“I'm still here, just not for everything”이라는 문장이 이 곡의 핵심입니다. 사랑을 거두는 말이 아니라, 누군가를 아끼는 일이 자신을 잃는 대가가 되어서는 안 된다는 상기입니다. 결국 Not for Everything은 누군가를 온전히 사랑하면서도 그 사람의 감정 세계 전부까지 책임지지 않아도 된다는 것을 배워 가는 이야기입니다.`

const [home, about, music, detail, live, contact, menu] = await Promise.all([
  client.getDocument('homePage'),
  client.getDocument('aboutPage'),
  client.getDocument('musicPage'),
  client.getDocument('musicDetail'),
  client.getDocument('livePage'),
  client.getDocument('contactPage'),
  client.getDocument('menuPage'),
])

await client
  .transaction()
  .patch('homePage', {
    set: {
      releaseTitle: loc(home.releaseTitle || 'Not For Everything', home.releaseTitle || 'Not For Everything'),
      listenLabel: loc('지금 듣기', 'Listen Now'),
      bio: text(homeBioKo, home.bio || homeBioEn),
    },
  })
  .patch('aboutPage', {
    set: {
      name: loc('김나윤', about.name || 'Nayun Kim'),
      location: loc('런던/서울', about.location || 'London/Seoul'),
      role: loc('보컬/싱어송라이터', about.role || 'Vocal/Singer-songwriter'),
      bio: text(about.bio || aboutBioKo, aboutBioEn),
      discographyTitle: loc('디스코그래피', 'Discography'),
      interviewTitle: loc('인터뷰', 'Interview'),
      businessTitle: loc('비즈니스', 'Business'),
      discography: (about.discography || []).map((item, index) => ({
        _key: `disco-${index}`,
        _type: 'localeString',
        ko: typeof item === 'string' ? item : item.ko,
        en: typeof item === 'string' ? item : item.en,
      })),
      interviews: (about.interviews || []).map((item) => ({
        ...item,
        label: loc(
          typeof item.label === 'string' ? item.label : item.label?.ko,
          typeof item.label === 'string' ? item.label : item.label?.en,
        ),
      })),
    },
  })
  .patch('musicPage', {
    set: {
      listenLabel: loc('지금 듣기', music.listenLabel || 'Listen Now'),
      moreLabel: loc('더보기', music.moreLabel || 'More info'),
      slides: (music.slides || []).map((slide) => ({
        ...slide,
        title: loc(
          typeof slide.title === 'string' ? slide.title : slide.title?.ko,
          typeof slide.title === 'string' ? slide.title : slide.title?.en,
        ),
      })),
    },
  })
  .patch('musicDetail', {
    set: {
      title: loc(detail.title || 'Not For Everything', detail.title || 'Not For Everything'),
      quote: text(
        '사랑은 다른 사람의 감정 세계에 제한 없이 기대도 된다는 뜻으로 오해되어서는 안 됩니다.',
        detail.quote ||
          "Love should never be mistaken for unlimited access to another person's emotional world.",
      ),
      body: text(detailBodyKo, detail.body || detailBodyEn),
      credits: (detail.credits || []).map((item) => ({
        ...item,
        label: loc(
          {
            'Artist / Vocal': '아티스트 / 보컬',
            Lyrics: '작사',
            Composition: '작곡',
            Arrangement: '편곡',
            'Artwork / Photography': '아트워크 / 사진',
          }[typeof item.label === 'string' ? item.label : item.label?.en] ||
            (typeof item.label === 'string' ? item.label : item.label?.ko),
          typeof item.label === 'string' ? item.label : item.label?.en,
        ),
        value: loc('김나윤', 'Nayun Kim'),
      })),
    },
  })
  .patch('livePage', {
    set: {
      title: loc(live.title || 'LIVE', live.title || 'LIVE'),
      meta: loc('3:00 | 2027.01.12 | 런던', live.meta || '3:00 | 12 Jan 27 | London, UK'),
      items: (live.items || []).map((item) => ({
        ...item,
        title: loc(
          typeof item.title === 'string' ? item.title : item.title?.ko,
          typeof item.title === 'string' ? item.title : item.title?.en,
        ),
      })),
    },
  })
  .patch('contactPage', {
    set: {
      emailLabel: loc('이메일', contact.emailLabel || 'Email'),
      snsLabel: loc('SNS', contact.snsLabel || 'SNS'),
      snsText: loc('인스타그램', contact.snsText || 'Instagram'),
    },
  })
  .patch('menuPage', {
    set: {
      items: (menu.items || []).map((item) => ({
        ...item,
        label: loc(
          {
            About: '소개',
            Music: '음악',
            'Live & Performance': '라이브',
            'EPK / Press Kit': 'EPK / 프레스킷',
            Contact: '연락',
          }[typeof item.label === 'string' ? item.label : item.label?.en] ||
            (typeof item.label === 'string' ? item.label : item.label?.ko),
          typeof item.label === 'string' ? item.label : item.label?.en,
        ),
      })),
    },
  })
  .commit()

console.log('Localized home, about, music, live, contact, and menu.')
