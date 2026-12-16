# Git 규칙

과제 요구: 브랜치 전략과 PR 기반 협업, 팀원별 의미 있는 커밋 10개 이상.

## 브랜치

- `main`: 배포 가능한 상태만 유지. 직접 push하지 않고 PR로만 합친다.
- 작업 브랜치: `<영역>/<작업>`. 영역은 `front`, `back`, `docs`, `chore`
  - 예: `front/chat-screen`, `back/auth-api`, `docs/readme`
- 브랜치는 작게 자주 합친다. 오래 두면 충돌이 커진다.

## 커밋 메시지

`type(scope): 제목` 형식. 제목은 한 줄, 무엇을 했는지 적는다.

- type: `feat`, `fix`, `refactor`, `style`, `docs`, `chore`, `test`
- scope: `front`, `back`, `docs` 등 영역
- 예: `feat(front): 채팅 입력창 글자 수 표시`

한 커밋에는 한 가지 변경만 담는다. "수정", "update"처럼 내용이 없는 메시지는 쓰지 않는다.

## PR

- 제목은 커밋 메시지와 같은 형식
- 템플릿(`.github/pull_request_template.md`)을 채운다
- 리뷰어 1명 이상의 승인 후 merge
- merge 전에 `main`을 가져와 충돌을 해결한다
