# 이름 규칙

- 컴포넌트 파일과 이름: PascalCase (`ChatMessage.tsx`)
- 훅: camelCase, `use` 접두사 (`useChatSession.ts`)
- 유틸, 일반 모듈: camelCase 또는 kebab-case 중 한 폴더 안에서 통일
- 타입, 인터페이스: PascalCase. `I` 접두사는 쓰지 않는다
- 상수: UPPER_SNAKE_CASE
- 환경 변수: UPPER_SNAKE_CASE. 브라우저에 노출하는 값만 `NEXT_PUBLIC_` 접두사
- `any`는 쓰지 않는다. 불가피하면 이유를 주석으로 남긴다
