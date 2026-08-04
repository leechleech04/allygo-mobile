# hooks

## 책임

특정 비즈니스 Feature에 종속되지 않는 공통 React Hook을 관리한다.

## 포함 예시

- App State 감지
- Debounce
- 이전 값 추적
- 공통 Keyboard 처리
- 공통 네트워크 상태 접근

## 포함하지 않는 Hook

- `useHelpRequest`
- `useMatching`
- `useSupportSession`
- `useNotifications`

도메인 데이터나 특정 Endpoint를 사용하는 Hook은 해당 Feature의 `hooks`에 둔다.
