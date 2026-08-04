# services

## 책임

HTTP, WebSocket, 기기 저장소, OS 권한, 기기 정보 등 앱 외부 시스템과의 기술적 연동을 관리한다.

## 하위 디렉터리

- `api`: HTTP Client, 인증 Interceptor, 공통 오류 변환
- `realtime`: 실시간 연결, 재연결, 구독 기반
- `storage`: SecureStore 및 일반 로컬 저장소 Adapter
- `permissions`: 위치, 카메라, 마이크, 알림 권한 Adapter
- `device`: 앱 버전, 네트워크, 기기 식별 정보 등 플랫폼 기능

## 포함하지 않는 파일

- 특정 Endpoint의 비즈니스 API 함수
- 도움 요청이나 매칭 상태 해석
- Feature 전용 WebSocket Event 처리

## 의존 규칙

- `services`는 Feature를 참조하지 않는다.
- Feature는 Service의 기술 인터페이스를 사용해 외부 시스템과 통신한다.
- Expo SDK 직접 호출은 가능한 한 Service Adapter 내부로 제한한다.
