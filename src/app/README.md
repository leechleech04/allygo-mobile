# app

## 책임

Expo Router의 파일 기반 라우팅과 내비게이션 계층을 정의한다.

이 디렉터리의 파일 경로는 실제 앱 Route와 연결된다. Route Group, Stack, Tabs, Modal, Redirect 및 Route Parameter 처리를 담당한다.

## 포함하는 파일

- Expo Router Route 파일
- `_layout.tsx`
- `index.tsx`
- `+not-found.tsx`
- Route Group 디렉터리
- 동적 Route 디렉터리 또는 파일
- Route 진입 시 수행하는 최소 접근 제어 코드

## 포함하지 않는 파일

- API 호출 구현
- React Query Hook 구현
- Zod Schema
- 비즈니스 상태 전이 로직
- 복잡한 화면 UI 구현
- 여러 화면에서 재사용하는 컴포넌트

실제 화면은 `src/features/{feature}/screens`에서 가져와 연결한다.

## 의존 규칙

- `app`은 `src/features`, `src/components`, `src/hooks`, `src/providers`를 참조할 수 있다.
- `src` 내부 코드는 `app`을 참조하면 안 된다.
- Route 파일은 가능한 한 Parameter 수신, 접근 제어, 화면 연결만 수행한다.

## 파일 추가 기준

사용자에게 독립적인 내비게이션 목적지가 추가될 때 Route를 추가한다. 단순 UI 상태 변형은 별도 Route로 만들지 않고 기존 Feature Screen 내부 상태로 처리한다.
