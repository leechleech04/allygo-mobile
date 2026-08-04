# modal

## 책임

전체 화면 흐름 위에 Modal 방식으로 표시되는 독립 Route를 관리한다.

## 포함하는 Route

- 위치 검색
- 목적지 검색
- 이미지 확대 미리보기
- Route로 관리할 필요가 있는 전역 선택 화면

## 포함하지 않는 파일

- 한 화면 내부에서만 사용하는 Alert 또는 Bottom Sheet
- 단순 확인 Dialog
- Feature 전용 Modal 컴포넌트

## 파일 추가 기준

딥링크, Route Parameter, 브라우저 히스토리 또는 독립적인 내비게이션 수명이 필요한 Modal만 추가한다.
