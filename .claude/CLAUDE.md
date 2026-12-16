# Codyssey B7 Chatbot

Codyssey 도구과정 텀프로젝트 B7-1 "웹 기반 AI 챗봇 서비스 개발" 레포. front와 back을 한 레포에서 관리한다.

## 구조

- `front/` : Next.js 15 + React 19 + TypeScript + Tailwind CSS v4 (pnpm)
- `back/` : 백엔드. 구성은 백엔드 담당이 정한다 (과제 권장: FastAPI + SQLite)
- `.claude/` : AI 사용 규정. 이 파일과 `rules/`
- `.github/` : PR 템플릿

## 작업 원칙

- 자기 담당 폴더만 수정한다. front 작업은 `front/`, back 작업은 `back/` 안에서만 한다.
- 다른 폴더의 변경이 필요하면 직접 고치지 말고 PR 설명이나 이슈로 요청한다.
- AI API 키는 서버(back)에서만 쓴다. front 코드와 번들에 키를 넣지 않는다.
- `.env`는 커밋하지 않는다. 필요한 변수는 `.env.example`에 이름만 적는다.

## 자주 쓰는 명령 (front)

```
cd front
pnpm install
pnpm dev
pnpm lint
pnpm format
pnpm type-check
pnpm build
pnpm storybook
```

## 규칙 문서

- `rules/01-folder-structure.md` 폴더 구조
- `rules/02-naming.md` 이름 규칙
- `rules/03-git.md` 브랜치, 커밋, PR
- `rules/04-api-contract.md` front·back API 계약
- `rules/05-ai-usage.md` AI 사용 규정
