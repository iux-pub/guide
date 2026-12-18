# AGENTS.md — infoUX 하네스

> 모든 AI 코딩 에이전트(Claude Code·Codex·Cursor·Copilot 등)가 이 저장소에서 따르는 계약이다. Claude Code는 `CLAUDE.md`가 이 파일을 불러온다.
> §4의 규칙 목록은 `npm run build:rules`가 만든다. 직접 고치지 않는다.

## 1. 이 저장소

KRDS(범정부 UI/UX 디자인 시스템)의 품질 원칙과 INFOMIND UX팀 표준을 한곳에서 발행한다. 비공식이다 — 행정안전부·NIA의 KRDS 보증이 아니고 기준 원본은 krds.go.kr이다.

- 발행 채널: `starter/`(스타터 키트), `mcp/`(infoUX MCP 서버), 문서 사이트(`site/`), `prompts/`.
- 원본: `rules.json`, `references/`, `contracts/`, `tokens/foundation.json`·`tokens/brand.json`, `src/`.
- 생성물: 이 파일 §4, `mcp/data/`, `prompts/`, `starter/`의 복사본, `site/conventions/`, `tokens/build/`. 원본을 고치고 `npm run build:rules && npm run build:prompts && npm run build:references && npm run build:mcp && npm run sync:starter`로 다시 만든다.

## 2. 작업 순서

절차의 단일 원본은 `contracts/agent-workflow.json`이다.

1. 사이트 유형(일반사이트·공공서비스·공공기관·CMS·관리자·커머스·예약), 핵심 과업, 페이지 유형을 정한다. 형식은 `contracts/task-contract.md`다. `infoux.json`에 `profile`·`pageTypes`가 있으면 그것이 선언이다. 단순 수정은 응답에 한 줄로 밝힌다. 정하지 못한 것은 가정을 밝히고 진행한다.
2. 작업에 맞는 절차를 읽는다 — `references/workflows/`(MCP `get_workflow`): `design-page`, `create-component`, `design-form`, `design-widget`, `change-token`, `review-ui`.
3. 고치는 파일과 가장 가까운 `AGENTS.md`를 읽는다(`src/styles/`, `src/snippets/`, `tokens/`, `scripts/`, `site/`).
4. 기존 컴포넌트와 스니펫을 먼저 찾아 쓴다(`references/krds-components.md`, `src/snippets/`). 없으면 프로젝트 패턴으로 만들지 공통 컴포넌트로 올릴지 사용자에게 묻는다.
5. `npm run check`와 `npm run lint`를 돌린다.

메인·랜딩 페이지(`pageType: main`)는 `references/design-intelligence.md`를 따른다. 브리프와 실제 재료로 자유롭게 디자인하고, 오류만 좁게 고치고, 사람이 판정한다.

## 3. 오류와 경고

- **오류**는 정답이 있는 것이다 — 접근성, 법령, KRDS 필수, 빌드를 깨는 것. 고친다. 요구사항을 바꾸지 않고는 고칠 수 없으면 사용자에게 알린다.
- **경고**는 작업·커밋·납품을 막지 않는다. 두 가지다. 「취향」 표시가 붙은 경고(섹션 구성, 장식, 모양, 카피 톤)는 사람이 판단할 것이다 — 맥락에 맞으면 그대로 두고, 메인·랜딩에서는 고치지 않고 사람 판정에 넘긴다. 표시가 없는 경고(모션 최소화, alt 품질, 과업 진입 등)는 좁게 고치는 쪽이 기본이다.
- 멈추고 묻는 경우는 둘이다 — 오류를 요구사항을 바꾸지 않고는 고칠 수 없을 때, 외부 AI에 넣을 자료에 비공개 표시나 개인정보가 있는데 발주처 승인이 확인되지 않을 때.
- 규칙끼리 부딪치면 접근성(WCAG·KWCAG AA) → 프로젝트 목적과 사용성 → 토큰(`tokens/`) → KRDS → 프로젝트 스타일 순이다. 사용자 지시가 접근성을 깨면 확인을 받는다.

항상 지키는 바닥은 다음과 같다. 나머지는 §4와 검사 출력이 알려 준다.

- 색은 `var(--color-*)` 토큰만 쓴다.
- 루트 글자 크기가 62.5%다. 간격·크기·글자는 rem 값이나 Tailwind rem 임의값(`p-[2.4rem]`)으로 쓰고, Tailwind 기본 스케일(`p-4`, `text-sm`)은 쓰지 않는다.
- 페이지 골격은 건너뛰기 링크 → `header#header` → `main#main` → `footer#footer`이고, `main` 안은 `section > .container`다. 섹션마다 접근 가능한 이름을 준다.
- 누르는 것은 `<button>`·`<a>`다. 이미지 `alt`, 폼 `<label>`, 초점 표시, 모바일 터치 영역 44px을 지킨다.
- 클래스 이름은 BEM이다(5-objects·6-components). 상태는 ARIA·`hidden` 속성으로 먼저 표현한다.
- 실제 콘텐츠를 쓴다. 문구·연락처·링크를 지어내지 않는다.
- 공식 배너·정부 상징·운영기관 식별자는 대상이 확인된 때만 만든다.

## 4. 오류로 막는 규칙 (자동 생성 — `rules.json`)

<!-- AGENTS_RULES_START -->

> 본 섹션은 `rules.json`에서 자동 생성. `npm run build:rules`로 갱신.

### CSS 규칙
- **R-01** — 색은 어디에 쓰든 var(--color-*)만 — 선언 값·Tailwind 팔레트·흑백·임의값·style 속성 안까지. 간격·크기는 rem 임의값(R-37)
- **R-03** — SCSS 사용 금지 — 표준 CSS nesting + Tailwind v4 문법 허용
- **R-19** — 스타일 CSS는 Tailwind v4 @apply 우선 — 토큰 값은 var(--token) 유지
- **R-20** — 호환성 위험 CSS 선택자 금지 — 핵심 CSS에서 :has() 사용 금지
- **R-24** — 한글 조판 하한 — keep-all 존재 필수·음수 자간(2.4rem 이상 제목 -0.03em 이내 예외)·keep-all 무력화 금지, 1.5 미만 행간 경고(마크업은 오류)
- **R-26** — 폰트 스택 — 1순위는 카탈로그 한글 폰트, 서체는 토큰으로만(font-family 직접값·font-serif·외부 폰트 호스트 금지)
- **R-37** — Tailwind 기본 타입·행간·간격·컨테이너 스케일 금지 — 62.5% 루트에서 37.5% 작아진다, rem 임의값을 쓴다
- **R-38** — KRDS 최소 글자 — 1.3rem 미만 금지, body 1.6rem·본문 성격 요소 1.5rem 이상, 단계 밖 크기 경고
- **R-48** — 모바일 우선 — 360px 넘는 모바일 고정 폭 금지, 모바일 기본 열 없는 3열 이상 그리드 경고

### BEM 네이밍
- **R-05** — element 2단계 중첩 금지 — 평탄화
- **R-06** — 시각적 modifier 금지 — 의미적 이름 사용
- **R-17** — 상태는 ARIA·hidden 속성을 먼저 — ARIA로 표현할 수 없을 때만 BEM modifier, .is-* / .has-* 금지
- **R-18** — modifier 이름은 허용 어휘(contracts/class-naming.json)에서 — 시각적 단어 금지

### HTML/마크업 규칙
- **R-09** — img alt 속성 필수 — 일반 어휘·파일명·연번 alt는 경고
- **R-10** — 인터랙티브 요소는 시맨틱 HTML 사용 — div onclick 금지
- **R-15** — HTML 기본 구조는 기존 인포마인드 사이트 패턴을 우선 유지한다
- **R-23** — 가짜·자리 콘텐츠 금지 — 채움 문구·placeholder 핫링크·'질문 1' 연번 레이블·자리값 제목·지어낸 연락처
- **R-27** — 아이콘은 카탈로그에서 가져온다 — 임의 SVG 삽입 금지
- **R-29** — 마크업의 BEM 클래스는 CSS에 실재해야 한다 — 없는 modifier 금지, 없는 element 경고
- **R-30** — 링크는 실제 목적지와 그 목적지를 말하는 이름을 가진다 — 빈 값·#·javascript: 금지, 더보기만인 이름 경고
- **R-32** — 푸터에 KRDS 명칭 '개인정보 처리방침' 링크를 실제 주소로 둔다 — 옛 명칭 금지, 강조는 그 링크에만
- **R-39** — main 안 h1은 하나, 제목 단계를 건너뛰지 않는다
- **R-40** — 공공 화면은 모든 페이지 헤더에 통합검색을 둔다(오류). 공공 메인 첫 화면의 과업 진입과 마케팅 템플릿 섹션은 알리기만 한다
- **R-41** — 브레드크럼·사이드 메뉴는 본문 바로가기 목적지 밖, main 첫 제목은 h1, 3단계 이상 서브는 브레드크럼(오류). 서브 첫 섹션의 비주얼 히어로는 알리기만 한다
- **R-45** — 한국어 화면의 영문 전용 UI 레이블, lang 없는 언어 링크, 고르기만 해도 이동하는 select를 쓰지 않는다
- **R-46** — publicIdentity가 required로 확정되지 않으면 공식 배너·운영기관 식별자·정부 상징을 만들지 않는다
- **R-47** — 개인정보 수집 폼은 동의 옆에 목적·항목·보유 기간·거부권을 알리고, 동의를 미리 체크하지 않으며, 주민등록번호를 받지 않는다

### 접근성 규칙
- **R-11** — 포커스 스타일 필수 — :focus { outline: none } 금지
- **R-12** — 색상 대비 — 일반 텍스트 4.5:1 이상, 큰 텍스트 3:1 이상
- **R-13** — 터치 영역 최소 44×44px — 터치 입력 기기 기준
- **R-14** — 건너뛰기 링크 필수 — .skip-to-content
- **R-16** — 인터랙티브 컴포넌트는 필수 ARIA 속성을 누락할 수 없다
- **R-21** — html lang 속성 필수 — 문서 기본 언어 명시
- **R-28** — 확대 차단 금지 — viewport에 user-scalable=no·0 또는 maximum-scale 2 미만 금지
- **R-33** — 자동 전환·자동 재생에는 정지 버튼(첫 포커스)이 있어야 하고, 무한 롤링 마키는 쓰지 않는다

그 밖의 규칙 16개(경고·안내)는 여기 싣지 않는다 — 검사 출력에 나오면 판단해서 고치거나 둔다.
<!-- AGENTS_RULES_END -->

## 5. 필요할 때 읽는 문서

전부 읽지 않는다. 작업에 닿는 것만 읽는다. MCP에서는 `get_reference("이름")`이다.

| 작업 | 문서 |
|------|------|
| 사이트 유형 판정 | `references/project-profiles.md` |
| 메인·랜딩 | `references/design-intelligence.md`, 서식 `contracts/design-plan.md` |
| 서브·헤더·푸터 관행 | `references/korean-web-patterns.md` |
| 컴포넌트 마크업·스타일 | `references/krds-components.md`, `src/snippets/{name}.md` |
| root 태그·ARIA·키보드 | `references/html-semantics.md` |
| 접근성 | `references/accessibility.md` |
| 토큰·Tailwind | `references/krds-tokens.md`, `references/tailwind-mapping.md` |
| CSS 구조·레이어·반응형 | `src/styles/AGENTS.md` |
| 클래스 이름 | `references/class-naming.md`, `contracts/class-naming.json` |
| 납품 전 점검 | `references/release-checklist.md` |
| 규칙 전문과 예시 | `rules.json`(MCP `get_rules`), `site/conventions/` |
| 저장소 기여 | `CONTRIBUTING.md` |

## 6. 명령어

```bash
npm run check         # 규칙 검사(오류만 실패)
npm run lint          # Stylelint + ESLint
npm run test:unit     # 검사기 단위 테스트
npm run build         # 생성물 전부 + 문서 사이트
npm test              # CI와 같은 전체 검증
```

하네스가 없는 외부 프로젝트에서는 그 프로젝트의 lint·build·test 명령을 찾아 돌리고, 없으면 바뀐 파일에서 §3의 바닥 항목을 직접 확인한 뒤 무엇을 자동으로, 무엇을 손으로 봤는지 보고한다.

코딩 스타일: 들여쓰기 2칸, 작은따옴표, 세미콜론은 CSS만, 주석은 한국어.
