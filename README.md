# 감사 불렛저널

가죽 수첩처럼 생긴 개인 불렛저널 겸 감사일기 앱입니다. 왼쪽 도트 노트에는 할 일·일정·메모를 짧게 적고, 오른쪽 줄노트에는 감사일기를 길게 씁니다.

- 실제로 쓰는 곳: Claude 아티팩트 (PC와 폰에서 같은 기록을 봅니다)
- 이 저장소에는 코드와 이미지만 있습니다. 일기 내용은 들어 있지 않습니다.

## 파일
- `index.html`: 화면, 스타일, 스크립트
- `leather.webp`, `paper.webp`: 가죽과 종이 질감
- `KyoboHandwriting2025lyb.woff2`: 교보문고 손글씨 2025 이유빈 글꼴. 아티팩트에만 올리고 이 저장소에는 넣지 않습니다(라이선스상 재배포 금지). 필요하면 눈누(noonnu.cc/font_page/1812)에서 받으세요.

## 저장 구조 (바꾸지 않음)
- 짧은 기록: `data/users/{사용자ID}/lists/logs/{YYYY-MM-DD 또는 YYYY-MM}` → `items.{id}` = `{t, x, s, p, h, o, to, from, d}` (`d`는 층위 0~2, 없으면 0. `x`와 감사일기 `body` 안의 `==글==`은 형광펜)
- 감사일기: `data/users/{사용자ID}/lists/thanks/{YYYY-MM-DD}` → `{title, body, at}`
- 설정: `data/users/{사용자ID}/settings` → `{leather, hand, start, owner}`
- 선언된 기능: `db`, `user`, `downloads`, `ui`

Claude 아티팩트 밖(예: 일반 웹 호스팅)에서 열면 Claude 저장소를 쓸 수 없어서 기기에만 저장됩니다.
