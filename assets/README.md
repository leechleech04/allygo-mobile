# assets

## 책임

빌드에 포함되는 정적 Asset을 종류별로 관리한다.

## 하위 디렉터리

- `fonts`: 앱에서 사용하는 Font 파일
- `icons`: 직접 관리하는 Icon Asset
- `images`: Illustration, Logo, Placeholder Image
- `animations`: Lottie 등 Animation Asset

## 규칙

- 파일명은 영문 `kebab-case`를 사용한다.
- 화면 ID나 임시 다운로드 이름을 그대로 사용하지 않는다.
- 사용하지 않는 Asset은 삭제한다.
- 사용자 업로드 파일이나 런타임 Cache는 이 디렉터리에 저장하지 않는다.
