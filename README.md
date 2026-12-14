# 🍽️ 후루룩짭짭맛좋은Home log

나만의 식당, 카페, 술집을 저장하고 방문 경험을 기록하는 개인 맛집 기록 웹앱입니다.

## 1. 프로젝트 소개

### 개발 배경

지도 서비스에 저장해 둔 장소들을 체계적으로 관리하고, 방문 여부와 별점, 후기, 재방문 의사 등을 한곳에서 기록하기 위해 개발했습니다.

React를 활용한 SPA 개발과 컴포넌트 설계, 상태 관리, 이벤트 처리, 외부 데이터베이스 연동을 직접 경험하는 것을 목표로 합니다.

### 프로젝트 정보

- 프로젝트명: food-home-log
- 서비스명: 후루룩짭짭맛좋은Home log
- 개발 형태: 개인 프로젝트
- 관련 미션: AI/SW 도구학습 (AI/SW Basic)
- 서비스 URL: https://food-home-log.vercel.app/
- GitHub: https://github.com/inmytree/food-home-log

## 2. 주요 기능

### 장소 관리

- 식당, 카페, 술집 등록 및 관리
- 장소 등록, 조회, 수정, 삭제(CRUD)
- 대표 메뉴, 가격, 주소 기록
- 네이버 지도 및 카카오 지도 연결

### 개인 방문 기록

- 방문 완료 여부 관리
- 별점 및 방문 후기 작성
- 방문 날짜 기록
- 재방문 의사 기록
- 나의 맛집 지정
- 찜 목록 관리

### 검색 및 필터

- 장소 이름 검색
- 카테고리별 필터링
- 지역별 필터링
- 방문 여부 필터링
- 나의 맛집 필터링
- 최신순, 별점순, 이름순 정렬
- 페이지네이션

### 이미지 관리

- 대표 사진 업로드 및 미리보기
- 기존 사진 교체
- 장소 삭제 후 미사용 사진 정리
- 이미지 형식 및 용량 검증

### 사용자 인증 및 보안

- 이메일 및 비밀번호 로그인
- 로그아웃 및 로그인 세션 유지
- Supabase RLS를 활용한 접근 권한 제어
- 비공개 Storage 버킷 사용

### 반응형 UI

- PC 블로그형 레이아웃
- 모바일 가로형 장소 카드
- 모바일 하단 내비게이션
- 반응형 상세페이지 및 입력 폼

## 3. 기술 스택

| 구분 | 기술 |
| --- | --- |
| Frontend | React 19, JavaScript, JSX |
| Styling | CSS, CSS Variables |
| Routing | React Router DOM 7 |
| Build Tool | Vite 8 |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| File Storage | Supabase Storage |
| Code Quality | ESLint |
| Version Control | Git, GitHub |
| Deployment | Vercel |

## 4. 시스템 구조

```text
사용자
  │
  ▼
React SPA / Vite
  │
  ├── React Router
  │     └── 페이지 이동 및 라우팅
  │
  ├── UI Components
  │     └── 화면 구성 및 사용자 이벤트
  │
  ├── Custom Hooks
  │     ├── usePlaces: 장소 데이터 관리
  │     └── useAuth: 인증 상태 관리
  │
  └── Supabase Client
        ├── Auth: 사용자 인증
        ├── Database: 장소 정보 관리
        └── Storage: 장소 이미지 관리
```

## 5. 프로젝트 폴더 구조

```text
food-home-log/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── PlaceCard.jsx
│   │   ├── PlaceList.jsx
│   │   ├── PlaceForm.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── RegionFilter.jsx
│   │   ├── StarRating.jsx
│   │   ├── PlaceImage.jsx
│   │   ├── ImageUpload.jsx
│   │   ├── Loading.jsx
│   │   ├── ErrorState.jsx
│   │   └── EmptyState.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── PlaceListPage.jsx
│   │   ├── PlaceDetailPage.jsx
│   │   ├── PlaceCreatePage.jsx
│   │   ├── PlaceEditPage.jsx
│   │   ├── FavoritesPage.jsx
│   │   ├── LoginPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── hooks/
│   │   ├── usePlaces.js
│   │   └── useAuth.js
│   ├── lib/
│   │   ├── supabase.js
│   │   └── placeImages.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── package.json
├── vercel.json
└── README.md
```

## 6. 페이지 구성 및 라우팅

| Route | Page | 설명 |
| --- | --- | --- |
| / | HomePage | 메인 화면 및 기록 현황 |
| /places | PlaceListPage | 전체 장소 목록 |
| /places/new | PlaceCreatePage | 신규 장소 등록 |
| /places/:id | PlaceDetailPage | 장소 상세 정보 |
| /places/:id/edit | PlaceEditPage | 장소 정보 수정 |
| /favorites | FavoritesPage | 찜 목록 |
| * | NotFoundPage | 존재하지 않는 경로 처리 |

인증되지 않은 사용자는 LoginPage가 표시됩니다.

## 7. 데이터베이스 구조

### places 테이블

| 컬럼 | 데이터 타입 | 설명 |
| --- | --- | --- |
| id | uuid | 장소 고유 식별자 |
| name | text | 장소 이름 |
| category | text | 식당, 카페, 술집 |
| region | text | 지역 |
| address | text | 상세 주소 |
| menu | text | 대표 메뉴 |
| price | integer | 가격 |
| rating | integer | 별점 |
| review | text | 방문 후기 |
| is_visited | boolean | 방문 완료 여부 |
| is_favorite | boolean | 찜 여부 |
| is_best | boolean | 나의 맛집 지정 여부 |
| revisit | boolean | 재방문 의사 |
| visited_at | date | 방문 날짜 |
| naver_map_url | text | 네이버 지도 링크 |
| kakao_map_url | text | 카카오 지도 링크 |
| image_url | text | Storage 이미지 경로 |
| created_at | timestamptz | 생성 일시 |
| updated_at | timestamptz | 수정 일시 |

## 8. React 컴포넌트 설계

재사용성과 유지보수성을 고려하여 페이지와 UI 컴포넌트를 분리했습니다.

| 컴포넌트 | 역할 |
| --- | --- |
| Header | 공통 내비게이션 및 로그아웃 |
| PlaceCard | 개별 장소 카드 표시 |
| PlaceList | 장소 목록 렌더링 |
| PlaceForm | 등록 및 수정 공통 입력 폼 |
| SearchBar | 검색어 입력 |
| CategoryFilter | 카테고리 필터 |
| RegionFilter | 지역 필터 |
| StarRating | 별점 표시 |
| PlaceImage | 장소 이미지 조회 및 표시 |
| ImageUpload | 사진 선택 및 미리보기 |
| Loading | 로딩 상태 표시 |
| ErrorState | 오류 상태 표시 |
| EmptyState | 빈 데이터 상태 표시 |

## 9. 상태 관리 및 데이터 흐름

### 상태 관리

React의 useState를 활용하여 입력값, 검색 조건,
페이지네이션, 이미지 선택, 저장 상태 등을 관리합니다.

### 커스텀 훅

- usePlaces: 장소 데이터 조회 및 상태 관리
- useAuth: 인증 세션 및 로그인 상태 관리

### 사용자 이벤트와 리렌더링

```text
사용자 이벤트
    ↓
setState 또는 Supabase 요청
    ↓
상태 변경
    ↓
React 컴포넌트 리렌더링
    ↓
변경된 화면 표시
```

대표적인 데이터 흐름은 다음과 같습니다.

- 검색어 입력 → search 상태 변경 → 검색 결과 갱신
- 카테고리 선택 → category 상태 변경 → 장소 목록 필터링
- 방문 상태 변경 → DB 업데이트 → 버튼 상태 갱신
- 사진 선택 → photo 상태 변경 → 이미지 미리보기
- 폼 제출 → saving 상태 변경 → 저장 및 페이지 이동

## 10. 비동기 데이터 처리

Supabase 데이터 요청 과정에서 발생하는 상태를
공통 UI 컴포넌트로 처리했습니다.

- 로딩: Loading 컴포넌트
- 성공: 데이터 목록 렌더링
- 실패: ErrorState 컴포넌트
- 빈 데이터: EmptyState 컴포넌트

useEffect를 활용하여 화면 진입 시 데이터를 요청하고,
async/await를 이용하여 비동기 처리를 구현했습니다.

## 11. 이미지 처리 및 보안

이미지는 Supabase Storage의 비공개 place-images
버킷에 저장하며, DB에는 이미지 경로만 저장합니다.

사진 교체 시 다음 순서로 처리합니다.

1. 신규 사진 업로드
2. 장소 데이터 업데이트
3. DB 저장 성공 확인
4. 기존 이미지 참조 여부 확인
5. 미사용 이미지 삭제

DB 저장 결과가 불분명한 경우에는 데이터 보존을
우선하여 이미지를 즉시 삭제하지 않습니다.

Supabase Authentication과 RLS를 적용하여
허용된 계정만 개인 장소 데이터와 사진에 접근하도록
구성했습니다.

환경변수 및 개인 데이터는 GitHub에 포함하지 않습니다.

## 12. 설치 및 실행 방법

### 프로젝트 다운로드

```bash
git clone https://github.com/inmytree/food-home-log.git
cd food-home-log
```

비공개 저장소인 경우 저장소 접근 권한이 필요합니다.

### 라이브러리 설치

```bash
npm install
```

### 환경변수 설정

프로젝트 최상위 경로에 .env 파일을 생성합니다.

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

.env.example 파일을 참고하여 본인의 Supabase
프로젝트 정보를 입력합니다.

실행하려면 places 테이블, Storage 버킷, 인증 계정 및
RLS 정책이 설정된 Supabase 프로젝트가 필요합니다.

### 개발 서버 실행

```bash
npm run dev
```

터미널에서 o + Enter를 입력하거나 다음 주소로 접속합니다.

http://localhost:5173/

### 코드 검사 및 빌드

```bash
npm run lint
npm run build
```

### 배포용 빌드 미리보기

```bash
npm run preview -- --open
```

## 13. 개발 과정 및 트러블슈팅

| 문제 | 해결 방법 |
| --- | --- |
| DB 컬럼 및 제약조건 중복 생성 오류 | 기존 스키마와 제약조건 조회 후 필요한 부분만 수정 |
| 필터 상태 초기화 전 참조 오류 | useState 선언 위치를 필터링 로직보다 위로 이동 |
| 이미지 업로드 후 DB 경로가 NULL로 저장되는 문제 | 업로드 반환값을 uploadedPath에 저장한 후 payload에 전달 |
| 사진 교체 및 삭제 후 미사용 이미지 발생 | DB 참조 여부 확인 후 Storage 이미지 삭제 |
| 모바일에서 하단 메뉴가 콘텐츠를 가리는 문제 | 모바일 하단 내비게이션 높이에 맞춰 여백 확보 |
| SPA 배포 시 직접 경로 접근 문제 | vercel.json의 rewrites 설정을 활용 |

## 14. 테스트 결과

- 장소 등록, 조회, 수정, 삭제 테스트
- 검색, 필터, 정렬, 페이지네이션 테스트
- 사진 업로드, 교체, 삭제 테스트
- 로그인, 로그아웃 및 세션 유지 테스트
- 로딩, 오류, 빈 데이터, 404 페이지 테스트
- PC 및 모바일 반응형 UI 테스트
- 다른 사용자 권한을 모의 적용한 RLS 조회 테스트
- ESLint 및 프로덕션 빌드 검사

## 15. 향후 개선 사항

- 지도 API를 활용한 장소 시각화
- 장소별 복수 이미지 관리
- 방문 기록 통계 및 시각화
- 서버 측 검색 및 페이지네이션
- 네트워크 오류 등으로 남은 미사용 이미지 정리
- 미션 평가용 독립적인 데모 데이터 구성

## 16. 개발 소감

React의 컴포넌트 구조와 props, state를 활용하여
재사용 가능한 UI를 설계하고, 사용자 이벤트에 따른
데이터 변경 및 화면 렌더링 흐름을 경험했습니다.

또한 Supabase 연동을 통해 실제 데이터를 관리하고,
인증과 접근 권한, 이미지 파일 관리 등 서비스 운영에
필요한 요소를 학습했습니다.

단순히 화면을 구현하는 것을 넘어 개발, 테스트,
버전 관리, 배포까지 웹 서비스 개발의 전체 과정을
경험할 수 있었습니다.

똥 하..
