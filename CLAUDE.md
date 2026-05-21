# chery-workboard

## 프로젝트 개요
팀원들과 실시간으로 공유할 수 있는 칸반 워크보드 웹앱.

## 기술 스택
- **프론트엔드**: React (Vite)
- **실시간 DB**: Firebase Firestore (`onSnapshot`으로 실시간 동기화)
- **배포**: Vercel 예정

## 기획 배경 (대화 요약)
- WebSocket + Firestore 조합을 고려했으나, Firestore의 `onSnapshot` 리스너가 실시간 동기화를 내장 지원하므로 **Firestore만 사용**하기로 결정
- 백엔드 서버 없이 Firebase만으로 구성 → Vercel 단독 배포 가능

## 주요 기능 (기획)

### 칸반 보드
- 컬럼: `To Do` / `In Progress` / `Done`
- 카드 드래그 앤 드롭으로 상태 변경
- 카드 추가 / 수정 / 삭제

### 카드 정보
- 제목, 설명, 담당자, 마감일, 우선순위 (높음/중간/낮음), 태그/라벨

### 필터 & 검색
- 담당자별 / 우선순위별 필터
- 키워드 검색

### 컬럼 관리
- 컬럼 추가 / 삭제 / 이름 변경

### 실시간 공유
- Firestore `onSnapshot`으로 모든 접속자에게 변경사항 즉시 반영

## 프로젝트 구조 (예정)
```
src/
  components/
    Board.jsx       # 전체 보드
    Column.jsx      # 칸반 컬럼
    Card.jsx        # 태스크 카드
    CardModal.jsx   # 카드 상세/편집
  firebase/
    config.js       # Firebase 초기화
    firestore.js    # Firestore CRUD 함수
  App.jsx
  main.jsx
```

## Firebase 설정
Firebase 콘솔에서 프로젝트 생성 후 `src/firebase/config.js`에 설정값 입력 필요:
```js
// src/firebase/config.js
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  // ...
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
```
