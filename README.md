# Morrow Market · React 실습 앱

12주 동안 React를 실습하고 포트폴리오로 남길 프로젝트입니다.
화면 마크업과 클래스는 옆 폴더의 퍼블리싱(`../morrow-market-publish`)을 참고하고, 상태와 로직은 직접 작성합니다.

HTML을 JSX로 옮기는 단순 변환(`class` → `className`, `<img />` 태그 닫기 등)은 AI에게 맡겨도 됩니다. AI 도우미 규칙은 [`AGENTS.md`](./AGENTS.md)에 있습니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 타입 검사 + 빌드
npm run lint
```

## 기술 스택 (현재)

React 19 · TypeScript · Vite · Tailwind CSS v4

라이브러리는 필요한 주차에만 추가합니다.

| 주차 | 추가할 것 |
|---|---|
| 3주 차 | React Router |
| 4주 차 | MSW |
| 6주 차 | TanStack Query |
| 7주 차 | Zustand |
| 8주 차 | React Hook Form, Zod |
| 10주 차 | Vitest, React Testing Library |

## 세팅 내용

- `src/index.css`: 퍼블리싱과 같은 디자인 토큰(`bg-ivory`, `text-primary`, `border-line` …)과 유틸리티(`glass`, `scroll-row`, `label-hidden`)
- `index.html`: 한국어 설정, Noto Sans KR · IBM Plex Mono 폰트
- `public/images`: 상품 일러스트와 잎사귀 배경

## 폴더 구조

```
src/
├── components/product/   # 1주 차: ProductCard
├── data/                 # 1주 차: 상품 Mock 데이터
├── types/                # 1주 차: Product 타입
├── App.tsx
├── index.css
└── main.tsx
```

`pages/`, `api/`, `hooks/`, `stores/` 같은 폴더는 필요해지는 주차에 만들고, 커밋 메시지에 이유를 남깁니다.
