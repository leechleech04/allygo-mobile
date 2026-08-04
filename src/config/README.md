# config

## 책임

환경변수 검증, 앱 실행 환경 설정, Feature Flag 등 배포 환경에 따라 달라지는 설정을 관리한다.

## 포함 예시

- `env.ts`
- `appConfig.ts`
- `featureFlags.ts`

## 규칙

- `process.env` 접근은 가능한 한 `env.ts`로 제한한다.
- 필수 환경변수는 앱 시작 시 검증한다.
- Secret은 `EXPO_PUBLIC_*` 환경변수에 저장하지 않는다.
- 설정값과 비즈니스 상수를 혼합하지 않는다.
