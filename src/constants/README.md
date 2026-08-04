# constants

## 책임

여러 Feature에서 공유하는 변경 가능성이 낮은 전역 상수를 관리한다.

## 포함 예시

- 공통 Route 이름 보조 상수
- 앱 전역 제한값
- 날짜 및 거리 단위
- 공통 Storage Key 이름

## 포함하지 않는 상수

- 도움 요청 Category 표시명
- 매칭 Timeout
- 특정 Feature의 Query Key
- 특정 Form 제한값

도메인 전용 상수는 해당 Feature의 `constants`에 둔다.
