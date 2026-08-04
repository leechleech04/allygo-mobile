# components

## 책임

특정 AllyGo 도메인에 종속되지 않고 여러 Feature에서 재사용할 수 있는 UI 컴포넌트를 관리한다.

## 하위 디렉터리

- `ui`: Button, Text, Card, Badge 같은 원자적 UI
- `layout`: Screen, Header, 고정 CTA Layout 같은 화면 구조
- `feedback`: Loading, Empty, Error, Offline, Forbidden 상태 UI
- `form`: React Hook Form과 연결되는 공통 입력 컴포넌트

## 포함 기준

컴포넌트의 이름과 Props에서 특정 도메인 개념을 제거해도 의미가 유지되어야 한다.

예를 들어 `Button`, `EmptyState`는 포함할 수 있지만 `HelpRequestCard`, `MatchingHelperCard`는 각 Feature에 둔다.

## 의존 규칙

- `components`는 Feature를 참조하지 않는다.
- Theme과 전역 타입은 참조할 수 있다.
- API 요청이나 서버 상태 조회를 직접 수행하지 않는다.
