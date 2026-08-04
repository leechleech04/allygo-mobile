# providers

## 책임

앱 전체 또는 큰 Route 범위에 적용되는 React Context Provider를 관리한다.

## 포함 예시

- Query Provider
- 인증 Provider
- 네트워크 Provider
- 실시간 연결 Provider
- 최상위 `AppProviders`

## 의존 규칙

- Provider의 중첩 순서는 실제 의존 관계를 반영한다.
- 인증 정보에 의존하는 Realtime Provider는 Auth Provider 내부에 둔다.
- Feature 전용 Context는 해당 Feature 내부에 둔다.
- Provider를 전역 상태 저장소 대체 수단으로 남용하지 않는다.
