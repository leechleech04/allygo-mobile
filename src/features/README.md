# features

## 책임

AllyGo의 비즈니스 기능을 도메인 단위로 분리해 관리한다.

각 Feature는 화면, API, Query, Mutation, 입력 검증, 도메인 타입, 상태 전이 및 전용 컴포넌트를 소유할 수 있다.

## Feature 예시

- `auth`
- `help-request`
- `matching`
- `support-session`
- `chat`
- `location`
- `notification`
- `settings`

## 권장 내부 구조

{feature}/

├── README.md

├── api/

├── components/

├── hooks/

├── model/

├── schemas/

├── screens/

├── types/

├── constants/

└── index.ts

모든 하위 디렉터리를 미리 만들지 않고 실제 필요할 때만 추가한다.

## 포함하는 파일

- 해당 Feature 전용 Screen
- 해당 Feature의 API 요청 함수와 Query Key
- 해당 Feature 전용 Hook
- 해당 Feature 전용 UI 컴포넌트
- Zod Schema
- API DTO와 도메인 타입
- 매퍼, 상태 전이, 정책 함수

## 포함하지 않는 파일

- 여러 Feature에서 사용하는 원자적 UI
- 전역 HTTP Client
- OS Permission API Wrapper
- Secure Storage 기반 구현
- 앱 전체 Provider

## 의존 규칙

- Feature는 `components`, `services`, `theme`, `config`, `types`, `utils`를 참조할 수 있다.
- Feature 간 직접 참조는 최소화한다.
- 다른 Feature의 내부 파일을 직접 참조하지 않고 필요하면 해당 Feature의 `index.ts` 공개 API를 사용한다.
- 순환 의존성이 생기면 공통 도메인 추출보다 책임 경계가 잘못되었는지 먼저 검토한다.

## Feature 추가 기준

기획서·IA·API에서 독립된 상태와 사용자 흐름을 가지며, 자체 데이터 생명주기를 관리하는 기능일 때 Feature로 추가한다.
