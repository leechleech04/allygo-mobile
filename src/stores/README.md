# stores

## 책임

앱 전역에서 공유해야 하는 순수 클라이언트 상태를 Zustand Store로 관리한다.

## 포함 가능한 상태

- 앱 초기화 진행 상태
- 현재 네트워크 상태
- 일시적인 전역 UI 상태
- 즉각적 모드 전환을 위한 클라이언트 상태

## 포함하지 않는 상태

- 사용자 프로필
- 도움 요청
- 매칭 상태
- 지원 세션
- 채팅 메시지
- 알림 목록
- 도우미 승인 상태

서버가 원본인 데이터는 TanStack Query Cache로 관리한다.

## 의존 규칙

- Store Action은 API 요청을 직접 수행하지 않는다.
- 서버 변경 Mutation과 Store 갱신은 Feature Hook에서 조합한다.
- 영속화가 필요한 Store만 명시적으로 Storage Adapter를 사용한다.
