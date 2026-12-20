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

## 깃허브 페이지에서 쓰기

- 주소: https://gohyein-coder.github.io/gratitude-bullet-journal/
- Claude 아티팩트 밖에서 열면 기록은 이 기기(브라우저)에 저장되고, 꾸미기 → 구글 드라이브에서 구글 계정을 연결하면
  드라이브의 앱 전용 숨김 폴더(`bulletjournal.json`)와 맞춰져요. 깃허브에는 기록이 올라가지 않아요.
- 구글 로그인은 댄스로그와 같은 OAuth 클라이언트를 써요(같은 주소 gohyein-coder.github.io).
- 아티팩트의 기록 옮기기: 아티팩트 꾸미기 → "새 앱으로 옮길 파일 받기" → 새 앱 꾸미기 → "옮길 파일 가져오기".
- 교보 손글씨 폰트 파일은 저장소에 없고, 깃허브 페이지에서는 눈누의 웹 폰트 주소에서 불러와요.

## 앱으로 설치 (홈 화면)
- `manifest.webmanifest`, `sw.js`, `icons/` 로 깃허브 페이지 주소를 앱처럼 설치할 수 있어요.
- 갤럭시: Chrome으로 주소를 열고 메뉴(⋮) → 홈 화면에 추가 → 설치. 아이폰: Safari 공유 → 홈 화면에 추가.
- 서비스 워커는 깃허브 페이지에서만 등록돼요(Claude 아티팩트에서는 등록하지 않음). 화면 파일과 글꼴을 저장해 두어 오프라인에서도 열려요.
