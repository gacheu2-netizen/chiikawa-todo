# PRD: 오리지널 크리처 게이미피케이션 할 일 관리 웹앱 (가제: 풀뽑기 & 토벌 노트)

- **문서 버전:** v0.2 (검토 및 보완본)
- **최종 수정일:** 2026-12-12

---

## 1. 프로젝트 개요 (Overview)
* **제품명:** 풀뽑기 & 토벌 노트 (Weeding & Subjugation Todo)
* **핵심 컨셉:** **[노동(일상 루틴/집중 과제) → 보수 획득 → 나만의 보상 소비 및 파트너 교감]** 루프를 결합한 감성 게이미피케이션 할 일 관리(To-Do) PWA 웹 애플리케이션.
* **목표:** 단순한 체크리스트의 지루함을 탈피하여, 귀여운 오리지널 파트너 캐릭터와의 실시간 상호작용 및 보상 시스템을 통해 사용자의 일상 루틴 형성과 고난도 업무 완수를 돕는다.
* **저작권 및 IP 안전성 전략:**
  * 기존 상용 IP의 캐릭터명, 고유 대사, 원작 리소스를 일절 사용하지 않는다.
  * 생성형 AI 및 자체 디자인을 통해 독자적인 오리지널 캐릭터 3종(**모찌, 푸딩, 마스터**)과 손그림풍 UI 에셋을 구축하여 상업적·법적 리스크를 원천 차단한다.
  * *(참고)* 현재 `package.json`의 패키지명(`chiikawa-todo`) 등 초기 개발용 식별자는 정식 배포 전 오리지널 프로젝트명(예: `weeding-todo` 등)으로 변경한다.

---

## 2. 타겟 사용자 (Target Audience)
* **메인 타겟:** 귀여운 캐릭터와 수집·육성 요소를 선호하며, 딱딱한 생산성 툴(Notion, Jira 등)보다 직관적이고 감성적인 할 일 관리 앱을 찾는 2030 학생 및 직장인.
* **니즈:** 작은 할 일을 해냈을 때 즉각적인 칭찬과 시각적 피드백을 받고 싶고, 스스로에게 합리적인 보상을 부여하며 동기부여를 얻고자 하는 사용자.

---

## 3. 기술 스택 및 아키텍처 (Tech Stack)
* **Frontend:** Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, Framer Motion (캐릭터 리액션 및 코인 애니메이션)
* **Backend / BaaS:** Supabase (PostgreSQL, Supabase Auth 소셜 로그인, Row Level Security)
* **PWA (Progressive Web App):** `@serwist/next` 또는 Next.js App Router 내장 `app/manifest.ts` + 커스텀 Service Worker (Next.js 16 / Turbopack 호환성 확보; 구형 `next-pwa` 계열 패키지는 사용하지 않음)
* **Hosting:** Vercel
* **Assets:** AI 생성 오리지널 캐릭터 이미지 (WebP/PNG 투명 배경), 손그림 스타일 웹폰트

---

## 4. 핵심 기능 명세 (Core Features)

### 4.1. 파트너 캐릭터 시스템
사용자는 온보딩 또는 설정 화면에서 3종의 오리지널 파트너 중 1명을 선택할 수 있으며, 파트너는 사용자의 할 일 상태에 따라 실시간으로 표정(`Idle`, `Happy`, `Sad`)과 대사 말풍선이 변한다.

| 파트너명 | 오리지널 컨셉 | 성격 및 리액션 | 전용 게임성 버프 (Passive Skill) & 발동 조건 |
| :--- | :--- | :--- | :--- |
| **모찌** | 작고 둥근 하얀 숲속 햄스터 | 소심하지만 성실함. 할 일을 미루면 땀 흘리며 울상, 완료 시 *"해냈어!"* 환호. | **꾸준함의 달인:** '제초(일상)' 퀘스트 **최초 완료 보상 3회 누적 시** 보너스 코인 +10% (+3코인) 지급 후 카운트 초기화 |
| **푸딩** | 에너지 넘치는 노란 귀 토끼 | 하이텐션 분위기 메이커. *"최고야!"* 기합과 함께 춤추며, 미루면 하품하며 딴청. | **텐션 폭발:** **사용자 로컬 타임존 자정(00:00) 기준 1일 1회**, 하루 할 일 3개 이상 최초 완료 시 랜덤 보너스(10~30코인) 지급 |
| **마스터** | 망토를 두른 진지한 해달 | 묵직한 모험가 멘토. 장비를 손질하며 대기하고, 완료 시 파르페를 먹으며 칭찬. | **집중 공략:** '토벌(집중)' 퀘스트 최초 완료 시 기본 보수의 +20% (+10코인) 추가 지급 |

### 4.2. 할 일 관리 (제초 & 토벌 퀘스트)
* **퀘스트 등급 이원화:**
  * **🌱 제초 (Weeding):** 가벼운 일상 루틴, 습관 (예: 물 1L 마시기, 책상 정리). 기본 보수 **10 코인**.
  * **⚔️ 토벌 (Subjugation):** 집중이 필요한 업무, 공부, 마감 과제 (예: 기획서 초안 작성, 알고리즘 2문제 풀기). 기본 보수 **50 코인**.
* **CRUD 및 상태 관리:**
  * 할 일 추가(제목, 등급, 마감일 설정), 수정, 삭제, 완료 토글 기능.
  * 마감 기한이 임박(당일)하거나 초과된 미완료 할 일이 존재할 경우, 메인 화면의 파트너 표정이 `Sad` 상태로 전환.
* **코인 중복 지급/어뷰징 방지 규칙:**
  * 각 퀘스트에는 `reward_claimed` (boolean) 상태를 둔다.
  * **최초 완료 시 1회만** 코인 및 패시브 버프 카운트가 적립되며 `reward_claimed = true`로 기록된다.
  * 이후 실수로 완료를 취소(`is_completed = false`)하더라도 이미 지급된 코인은 회수하지 않으며, 다시 완료 처리해도 코인은 중복 지급되지 않는다.

### 4.3. 보수(코인) 및 상점 시스템
* **보수 적립:** 퀘스트 최초 완료 시 파트너가 `Happy` 모션과 함께 대사를 출력하며 코인이 적립됨.
* **보수 상점 (Reward Shop):**
  * **나만의 현실 보상 (Custom Rewards):** 사용자가 직접 보상을 등록하고 코인 가격(최소 10코인 이상)을 책정 (예: "치킨 시켜 먹기 - 300코인", "유튜브 1시간 보기 - 100코인"). 구매 시 보유 코인이 충분할 때만 차감되며 사용 내역에 기록됨.
  * **간식/아이템 선물 (In-App Items):** 파트너에게 줄 수 있는 음식(딸기 파르페, 특제 푸딩, 훈제 고기 등)을 구매해 파트너의 호감도(친밀도 게이지)를 올리는 수집 요소.

### 4.4. 검정 등급 승급 시스템 (Progression)
* 누적 최초 완료한 퀘스트 수 및 누적 획득 코인에 따라 사용자의 타이틀 등급이 자동 승급 (보수 차감이나 퀘스트 삭제 시에도 등급은 하락하지 않음).
* **등급 단계:** 견습생 → 초급 채집가 → 숙련 채집가 → 마스터 채집가 → 초급 토벌대원 → 최상위 랭커.

### 4.5. 데이터 동기화 및 비로그인 체험 (Onboarding & Migration Flow)
1. **비로그인 즉시 체험:** 첫 접속 시 로그인 없이 브라우저 `LocalStorage`를 통해 즉시 할 일 추가, 파트너 선택 및 코인 루프 체험 가능.
2. **클라우드 동기화 및 충돌 해결 정책 (Supabase Auth):**
   * Google/Kakao 소셜 로그인 연동 시 `LocalStorage` 데이터를 확인한다.
   * **기존 DB 데이터가 없는 신규 계정:** `LocalStorage`의 할 일, 보상 목록, 코인, 선택 파트너 정보를 그대로 DB로 마이그레이션.
   * **기존 DB 데이터가 있는 계정:** 덮어쓰기 사고를 방지하기 위해 사용자에게 **[로컬 데이터 병합하기 / 기존 계정 데이터 유지하기]** 선택 모달을 제공한다. 병합 선택 시 할 일·보상 목록은 추가(Append)하고 코인은 합산한다.

---

## 5. 데이터 모델 및 보안 설계 (Supabase PostgreSQL)

모든 테이블에 **Row Level Security(RLS)**를 활성화하여 인증된 사용자(`auth.uid() = user_id`)만 본인의 데이터를 조회·생성·수정·삭제할 수 있도록 제한한다.

* **`profiles`** (사용자 상태 및 재화)
  * `id` (uuid, PK → `auth.users.id`), `display_name` (text), `coins` (integer, default 0), `total_earned_coins` (integer, default 0), `completed_count` (integer, default 0), `rank_tier` (text), `selected_partner` (text: `'mochi' | 'pudding' | 'master'`), `mochi_streak` (integer, default 0), `pudding_last_bonus_date` (date, nullable), `created_at` (timestamptz)
* **`todos`** (제초/토벌 퀘스트)
  * `id` (uuid, PK), `user_id` (uuid, FK → `profiles.id`), `title` (text), `category` (text: `'weeding' | 'subjugation'`), `due_date` (date, nullable), `is_completed` (boolean, default false), `reward_claimed` (boolean, default false), `completed_at` (timestamptz, nullable), `created_at` (timestamptz)
* **`rewards`** (사용자 커스텀 보상 및 인앱 간식)
  * `id` (uuid, PK), `user_id` (uuid, FK → `profiles.id`), `title` (text), `cost` (integer), `reward_type` (text: `'custom' | 'snack'`), `created_at` (timestamptz)
* **`reward_logs`** (보상 구매 및 사용 내역)
  * `id` (uuid, PK), `user_id` (uuid, FK → `profiles.id`), `reward_id` (uuid, nullable), `title_snapshot` (text), `cost_spent` (integer), `purchased_at` (timestamptz)
* **`partner_intimacy`** (파트너별 친밀도)
  * `id` (uuid, PK), `user_id` (uuid, FK → `profiles.id`), `partner_id` (text), `intimacy_score` (integer, default 0)

---

## 6. 개발 마일스톤 (Milestones)
* **Phase 1 (MVP - 1~2주차):** Next.js 16 + Tailwind v4 환경 구축, 오리지널 AI 캐릭터 에셋 생성(3종 × 3표정), `LocalStorage` 기반 제초/토벌 CRUD 및 1회성 코인 적립 루프 완성.
* **Phase 2 (클라우드 & 상점 - 3주차):** Supabase 테이블·RLS 구축, 소셜 로그인 및 충돌 방지 마이그레이션, 보수 상점(커스텀 보상/간식) 및 등급 승급 시스템 구현.
* **Phase 3 (PWA & 고도화 - 4주차):** `manifest.ts` 및 `@serwist/next` 서비스 워커 적용(모바일 홈 화면 설치 및 오프라인 캐싱), 파트너별 패시브 버프 적용, `package.json` 패키지명 정리 후 Vercel 정식 배포.
