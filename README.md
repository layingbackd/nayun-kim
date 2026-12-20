# Nayun Kim

아티스트 사이트. Next.js로 구성되어 있습니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 을 엽니다.

## 관리자

`http://localhost:3000/admin`

기본 비밀번호는 `nayun` 입니다. 배포 환경에서는 `ADMIN_PASSWORD` 환경 변수로 바꿉니다.

로컬에서는 관리자에서 이미지, 링크, 소개글을 저장할 수 있습니다. Vercel에 배포된 뒤에는 저장소의 `data/content.json`과 `public` 파일을 수정하고 다시 배포해야 반영됩니다.

## 페이지

| 경로 | 설명 |
|------|------|
| `/` | Home |
| `/about` | About |
| `/music` | Music |
| `/live` | Live & Performance |
| `/about#press` | EPK / Press Kit |
| `/contact` | Contact |
| `/admin` | 관리자 |
