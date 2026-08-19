# 경기도의회 김승기 의원 홈페이지

Next.js 16(App Router) + TypeScript + Tailwind CSS v4 로 제작한 의원 소개 웹사이트입니다.
콘텐츠는 [경기도의회 공식 의원 홈페이지](https://www.ggc.go.kr/site/lwmkr/blog/12031/12)에
공개된 자료(2026-08-19 기준)를 바탕으로 구성했습니다.

## 페이지 구성

| 경로 | 내용 |
| --- | --- |
| `/` | 히어로(프로필 사진·소속), 기본정보 요약, 인사말 발췌, 최신 보도자료 3건, 회의록, 의정갤러리, 연락 CTA |
| `/profile` | 인사말 전문, 프로필 표(정당·선거구·위원회·의원실 등), 약력 및 경력 |
| `/press` | 보도자료 목록 |
| `/press/[id]` | 보도자료 본문 전문 + 이전글/다음글 + 원문 링크 |
| `/activity` | 의정활동 회의록 표, 발의의안 안내, 의정갤러리, 공식 자료 바로가기 |
| `/contact` | 의원실·정책지원관·지역상담소 연락처, 방문 안내, 메일 보내기 |

부가 라우트: `/sitemap.xml`, `/robots.txt`, 404 페이지

## 데이터 수정하기

모든 텍스트/이미지 매핑은 **[`src/data/member.ts`](src/data/member.ts)** 한 파일에 모여 있습니다.
보도자료 추가, 연락처 변경, 회의록·갤러리 항목 갱신은 이 파일만 고치면 전체 페이지에 반영됩니다.

이미지는 `public/images/` 에 있습니다.

```
public/images/profile.jpg           프로필 사진 (공식 홈페이지)
public/images/press-*.jpg           보도자료 사진
public/images/gallery-*.jpg         의정갤러리 사진
```

## 로컬 실행

```bash
npm install
```

```bash
npm run dev
```

http://localhost:3000 에서 확인합니다.

프로덕션 빌드 확인:

```bash
npm run build
```

## Vercel 배포

### 방법 A — GitHub 연동 (권장)

1. 이 폴더를 GitHub 저장소로 올립니다.

```bash
git init && git add -A && git commit -m "경기도의회 김승기 의원 홈페이지 초기 버전"
```

2. GitHub에 새 저장소를 만든 뒤 푸시합니다.

```bash
git remote add origin https://github.com/<계정>/<저장소>.git && git branch -M main && git push -u origin main
```

3. [vercel.com/new](https://vercel.com/new) 에서 해당 저장소를 Import 합니다.
   Framework Preset이 **Next.js** 로 자동 인식되며 별도 설정 없이 Deploy 하면 됩니다.

이후 `main` 브랜치에 푸시할 때마다 자동으로 재배포됩니다.

### 방법 B — Vercel CLI

```bash
npx vercel
```

안내에 따라 로그인/프로젝트 생성을 마친 뒤, 프로덕션 배포는 아래 명령으로 합니다.

```bash
npx vercel --prod
```

### 환경변수 (선택)

사이트 도메인이 확정되면 Vercel 프로젝트 설정 → Environment Variables 에 아래 값을 넣어 주세요.
Open Graph 이미지 경로와 `sitemap.xml` 의 절대 URL에 사용됩니다.

| 이름 | 예시 |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://ggc-kimseunggi.vercel.app` |

## 기술 스택

- Next.js 16.3 (App Router, Turbopack)
- React 19
- TypeScript
- Tailwind CSS v4
- `next/font` 로 Noto Sans KR 자체 호스팅
- `next/image` 자동 최적화 (전 페이지 정적 프리렌더)

## 안내

이 사이트는 공개된 공식 자료를 바탕으로 제작한 안내용 페이지입니다.
최신·공식 정보는 경기도의회 공식 홈페이지를 확인해 주시기 바랍니다.
