const posts = [
  { id: 1, title: "Vue.js 시작하기", content: "Vue.js 기본 문법과 설치 방법에 대해 알아봅니다.", createdAt: "2025-11-01T10:00:00Z" },
  { id: 2, title: "React vs Vue 비교", content: "React와 Vue의 장단점을 비교 분석합니다.", createdAt: 1761100000000 },
  { id: 3, title: "JavaScript 배열 다루기", content: "배열 메서드 map, filter, reduce 사용법을 정리합니다.", createdAt: new Date("2025-11-05T09:30:00") },
  { id: 4, title: "Node.js 서버 구축", content: "Express를 이용한 간단한 서버 만들기 예제입니다.", createdAt: "2025-11-07T14:20:00Z" },
  { id: 5, title: "비동기 처리 이해", content: "Promise, async/await 사용법과 주의점을 다룹니다.", createdAt: 1761200000000 },
  { id: 6, title: "CSS Flexbox 완전정복", content: "Flexbox 레이아웃을 실제 예제로 이해합니다.", createdAt: new Date("2025-11-10T16:45:00") },
  { id: 7, title: "웹 접근성 체크리스트", content: "접근성 준수를 위한 필수 체크리스트입니다.", createdAt: "2025-11-11T08:15:00Z" },
  { id: 8, title: "Git 브랜치 전략", content: "Gitflow와 trunk 기반 전략 비교", createdAt: 1761300000000 },
  { id: 9, title: "프론트엔드 성능 최적화", content: "렌더링 최적화와 불필요한 리렌더링 방지 방법", createdAt: new Date("2025-11-12T12:00:00") },
  { id: 10, title: "HTTP 상태 코드 정리", content: "200, 301, 404, 500 등 자주 쓰는 상태 코드 의미", createdAt: "2025-11-13T11:00:00Z" },
  { id: 11, title: "Vue Router 기초", content: "RouterLink, RouterView 사용법과 기본 개념", createdAt: 1761400000000 },
  { id: 12, title: "JWT 인증 이해", content: "토큰 기반 인증 방식과 장단점", createdAt: new Date("2025-11-14T09:00:00") },
  { id: 13, title: "REST API 설계", content: "RESTful API 설계 원칙과 좋은 네이밍", createdAt: "2025-11-15T13:30:00Z" },
  { id: 14, title: "PostgreSQL 기본 쿼리", content: "SELECT, INSERT, UPDATE, DELETE 예제", createdAt: 1761500000000 },
  { id: 15, title: "Redis 캐시 활용", content: "Redis를 이용한 데이터 캐싱과 TTL 설정", createdAt: new Date("2025-11-16T15:00:00") },
  { id: 16, title: "WebSocket 실시간 통신", content: "실시간 채팅 구현 예제와 주의점", createdAt: "2025-11-17T10:15:00Z" },
  { id: 17, title: "TypeScript 기초", content: "타입 선언, 인터페이스, 제네릭 간단 정리", createdAt: 1761600000000 },
  { id: 18, title: "프론트엔드 테스트 도구", content: "Jest와 Cypress를 이용한 테스트 예제", createdAt: new Date("2025-11-18T14:45:00") },
  { id: 19, title: "SPA와 MPA 차이", content: "싱글 페이지 앱과 멀티 페이지 앱 비교", createdAt: "2025-11-19T09:00:00Z" },
  { id: 20, title: "Vue 컴포넌트 재사용", content: "Props와 Slot을 활용한 컴포넌트 재사용 패턴", createdAt: 1761700000000 }
];

export function getPosts(){
  return posts;
}
