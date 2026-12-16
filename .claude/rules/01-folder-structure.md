# 폴더 구조

## 루트

```
front/   프론트엔드
back/    백엔드 (구성은 백엔드 담당이 정함)
.claude/ AI 사용 규정
.github/ PR 템플릿
```

## front/src

```
app/          라우트와 레이아웃 (Next.js App Router)
components/   재사용 컴포넌트
  ui/         버튼, 입력창 같은 기본 단위
lib/          유틸 함수, API 클라이언트
```

- 기능이 늘어나면 `features/<기능명>/`을 추가해 컴포넌트, 훅, 타입을 함께 둔다.
- 컴포넌트와 스토리는 같은 폴더에 둔다 (`Button.tsx`, `Button.stories.tsx`).
- 경로 별칭 `@/`를 쓰고 `../../` 상대 경로는 피한다.
