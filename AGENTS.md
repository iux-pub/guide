# AGENTS.md — INFOMIND UX Guide System

> 본 파일은 **모든 AI 코딩 에이전트**(Cursor, Aider, Codex CLI, Claude Code, Hermes Agent, GitHub Copilot Chat, Continue.dev, OpenCode 등 모델·도구 무관)가 이 저장소에서 작업할 때 따라야 할 컨트랙트다.
>
> Claude Code는 `CLAUDE.md`도 자동 인식하며, 다른 LLM 도구는 본 파일을 1차 진입점으로 읽는다.
>
> 자동 생성 섹션(규칙 목록)은 `npm run build:rules`로 갱신되며 직접 수정하지 않는다.

---

## 1. 이 저장소가 무엇인가

**KRDS(범정부 UI/UX 디자인 시스템)의 품질 원칙 + INFOMIND 실무 표준**의 단일 소스(SoT) 저장소다.
색상/상태 토큰 · CSS 컴포넌트 패턴 · 마크업 스니펫 · AI 컨트랙트(`references/` 기준 문서와 infoUX MCP)를 한 곳에서 발행한다.

발행 채널 4개:
- 스타터 키트 → `iux-pub/starter`
- AI 기준 배포 → infoUX MCP (`npx -y @infomind-ux/infoux-mcp`)
- 문서 사이트 → `_site/`
- LLM 컨텍스트 묶음 → `prompts/*.md`

---

## 2. 컨트랙트 자동 인식 (LLM 도구별)

**본 저장소(`infoUX/` 또는 `infomind-ux-guide`)에서 UI/CSS/HTML 작업을 시작하면 별도 발화 없이 본 룰을 따른다.**

도구별 인식 방식:

| 도구 | 인식 경로 | 비고 |
|------|----------|------|
| **Claude Code** | `CLAUDE.md` (자동) + infoUX MCP | 필요한 기준을 도구로 직접 조회 |
| **Cursor** | `AGENTS.md` (본 파일) + `.cursorrules` | 본 파일 1차 |
| **Aider** | `CONVENTIONS.md` 또는 `AGENTS.md` | `AGENTS.md` 우선 |
| **OpenAI Codex CLI** | `AGENTS.md` (자동) | 본 파일 |
| **GitHub Copilot Chat** | `.github/instructions/*.instructions.md` | 파일 경로별 자동 적용 |
| **Hermes Agent** | 사용자가 `prompts/` 첨부 또는 시스템 프롬프트 | `prompts/context.md` 권장 |
| **Continue.dev** | `AGENTS.md` (자동) + `.continue/config.json` | 본 파일 |

본 파일을 자동 인식하지 못하는 LLM은 사용자가 `prompts/context.md` 또는 본 파일을 대화에 첨부한다.

---

## 2.1 예방형 작업 라우팅

절차의 단일 원본은 `contracts/agent-workflow.json`이다. Codex와 Claude를 포함한 모든 에이전트는 아래 순서를 동일하게 수행한다.

UI/CSS/HTML은 검사부터 시작하지 않는다. 다음 순서로 올바른 생성 경로를 먼저 확정한다.

1. `contracts/task-contract.md` 형식으로 사이트 유형, 핵심 과업, 페이지 패턴, 재사용 컴포넌트, 위젯, 예외를 선언한다.
2. 현재 작업에 맞는 절차(`references/workflows/`, MCP `get_workflow`)를 적용한다: `design-page`, `create-component`, `design-form`, `design-widget`, `change-token`, `review-ui`.
3. 수정 파일과 가장 가까운 `AGENTS.md`를 추가로 읽는다.
4. 기존 카탈로그와 승인 패턴을 조합해 구현한다.
5. `npm run check`는 선택과 설계를 대신하지 않는 마지막 안전망으로 실행한다.

Task Contract의 필수 판단이 비어 있으면 UI 구현을 시작하지 않는다. 단순 수정은 작업 응답에 짧게 선언하고, 페이지·기능 단위 작업은 계약 파일을 남긴다.

### 메인·랜딩 페이지 — 생성은 자유롭게, 하네스는 바닥만

메인 디자인을 규칙으로 가르치면 결과가 나빠졌다(견본 17건 중 통과 2건, 하네스 없는 생성보다 못한 결과 — `references/design-intelligence.md` §0). `pageType: main`이거나 랜딩이면 `references/design-intelligence.md`(MCP `get_reference("design-intelligence")`)를 읽고 아래를 순서대로 한다.

1. 실제 콘텐츠(`contentSources`)와 기관 사진(출처·라이선스)을 확보한다. 사진이 없으면 실제 비율의 이미지 자리와 교체 목록을 둔다. 외부 AI에 넣을 자료의 정보 등급(N²SF 기밀 C·민감 S·공개 O)을 확인해 「재료」에 적는다 — 기밀은 넣지 않고, 민감은 발주처 승인이 있을 때만 넣는다.
2. 기관·1순위 과업·사용자·기준 수준·피할 것을 다섯 줄 이내 브리프로 쓴다.
3. 브리프와 재료만으로 자유롭게 디자인한다. 옛 형식표·블록 카탈로그·견본·결함 문항을 생성 맥락에 넣지 않는다.
4. 바닥만 교정한다 — check·lint 오류, 접근성·과업 흐름, KRDS 대조, 카피 사실성. 위반한 지점만 가장 좁게 고치고 디자인을 다시 하지 않는다. 검사 규칙과 디자인이 정면으로 부딪치면 지우기 전에 `exceptions[]`에 예외로 올린다. 바꾼 것을 `docs/design-plan.md` 「교정 기록」에 적는다.
5. 디자이너가 수정하고, 운영자·발주자가 「승인」 또는 「불통과」와 사유 원문을 「사람 판정」에 적는다. 디자이너 수정본 경로를 함께 남긴다.

`docs/design-plan.md`에 사람 판정 「승인」이 없으면 `npm run check:release`가 실패한다.

---

## 3. 절대 금지 (MUST NOT)

다음을 **위반하면 코드를 작성하지 않고 작업을 중단**한다:

- 색상 raw `hex`/`rgb`/`hsl` 직접 작성 (`#fff`, `rgb(0,0,0)`)
- Tailwind 기본 팔레트 raw 컬러 유틸
- 비-BEM 상태 클래스 (`.is-active`, `.has-error`, `.is-open`) — R-17
- 시각적 단어·허용 어휘 밖 modifier (`--blue`, `--big`, `--rounded`, `--shadow`) — R-18
- CSS에 없는 BEM 클래스를 지어내기 (`.card--featured`, `.card__media`) — R-29
- 인터랙티브 위젯(modal/tab/accordion/tooltip/disclosure/carousel/calendar)에서 필수 ARIA 누락 — R-16
- `div/span 클릭 핸들러 패턴` (시맨틱 HTML 의무) — R-10
- 이미지 `alt` 누락 — R-09
- `:focus { outline: none }` (포커스 가시성) — R-11

---

## 4. 절대 준수 (MUST)

| 항목 | 규정 |
|------|------|
| 사이트 유형 판정 | 코드 생성 전 일반사이트/공공서비스/공공기관/CMS·관리자/커머스·예약 중 먼저 판정 |
| 색상 | `var(--color-*)` 시맨틱 토큰 |
| 간격/크기 | CSS 직접값 또는 Tailwind rem 임의값(`p-[2.4rem]`). 루트가 62.5%라 Tailwind 기본 스케일(`p-4`, `text-sm`)은 37.5% 작게 렌더돼 쓰지 않는다(R-37). CMS·관리자 화면은 정보 밀도에 맞게 조정 |
| 폰트 | `var(--font-sans)` |
| 폰트 사이즈 | 프로젝트 타입 계층을 우선. 토큰화하지 않음. `text-[1.7rem] leading-[1.6]`처럼 rem 임의값·비율로 쓰고 `text-sm`·`leading-6` 같은 기본 스케일은 쓰지 않는다(R-37) |
| CSS 작성 | 표준 CSS nesting 허용, Tailwind v4 `@apply`/`@theme`/`@utility` 허용 |
| 반응형 작성 | 단순 속성 변경은 `@apply tablet:*`/`@apply pc:*` 우선, 복잡한 중첩 선택자는 관련 선택자 내부 `@media` 사용 |
| 터치 영역 | 모바일 인터랙티브 ≥ 44×44px |
| BEM | `.block__element--modifier` (5-objects · 6-components 한정) |
| HTML 기본 구조 | 큰 영역은 `header/main/footer`, `main` 안은 `section > .container` 구조 |
| HTML 컴포넌트화 | 페이지 전체가 아니라 `main` 내부의 section 단위로 분리 |
| Page shell | `<a href="#main" class="skip-to-content">` → `header#header` → `main#main` → `footer#footer` 순서. `main` 직계 자식은 section |
| Section 구조 | 각 `section`은 `.container`를 직접 포함하고 heading 또는 `aria-labelledby`/`aria-label`로 접근 가능한 이름 제공 |
| 조건부 정부/공공 요소 | 공식 배너, 정부 상징, 운영기관 식별자, 공공 푸터 필수 링크는 적용 대상이 확인된 경우에만 생성. 민간·사내·일반 CMS에서는 N/A |
| 컴포넌트 root 태그 | `references/html-semantics.md`는 참고 기준. 기존 패턴 위에 시맨틱/ARIA 보강 |
| 인터랙티브 위젯 ARIA | WAI-ARIA 1.2 APG 패턴 + KRDS 보강 |
| 상태 표현 | ARIA·hidden 속성 먼저 — CSS가 `[aria-selected="true"]`·`[aria-current="page"]`·`[hidden]`으로 모양을 바꾼다. ARIA로 표현할 수 없을 때만 BEM modifier (R-17) |
| modifier·클래스 | `contracts/class-naming.json` 허용 어휘에서만 고르고(R-18), 카탈로그 블록의 클래스는 CSS에 정의된 것만 쓴다(R-29). 결정 순서는 `references/class-naming.md` |
| 색상 대비 | 일반 텍스트 4.5:1, 큰 텍스트 3:1 (WCAG 2.1 AA) |

---

## 5. 핵심 규칙 (자동 생성 — `rules.json`)

`npm run check`가 자동 검출한다.

<!-- AGENTS_RULES_START -->

> 본 섹션은 `rules.json`에서 자동 생성. `npm run build:rules`로 갱신.

### CSS 규칙
- **R-01** `error` — 색은 어디에 쓰든 var(--color-*)만 — 선언 값·Tailwind 팔레트·흑백·임의값·style 속성 안까지. 간격·크기는 rem 임의값(R-37)
- **R-02** `warn` — !important 사용 금지 — 부득이한 경우 주석으로 사유 필수
- **R-03** `error` — SCSS 사용 금지 — 표준 CSS nesting + Tailwind v4 문법 허용
- **R-19** `error` — 스타일 CSS는 Tailwind v4 @apply 우선 — 토큰 값은 var(--token) 유지
- **R-20** `error` — 호환성 위험 CSS 선택자 금지 — 핵심 CSS에서 :has() 사용 금지
- **R-24** `error` — 한글 조판 하한 — keep-all 존재 필수·음수 자간(2.4rem 이상 제목 -0.03em 이내 예외)·keep-all 무력화 금지, 1.5 미만 행간 경고(마크업은 오류)
- **R-26** `error` — 폰트 스택 — 1순위는 카탈로그 한글 폰트, 서체는 토큰으로만(font-family 직접값·font-serif·외부 폰트 호스트 금지)
- **R-31** `warn` — 루트 글자 크기는 62.5%로 고정한다 — 다른 값·vw 금지(경고)
- **R-34** `warn` — 장식 효과(취향 — 알리기만 한다) — 장식 그라데이션·그라데이션 글자·글래스(backdrop)·큰 블러·컬러 글로우 그림자
- **R-35** `warn` — 모양(취향 — 알리기만 한다) — KRDS 반경 상한 1.2rem을 넘는 반경, 지정 블록·정사각 원형 밖의 완전 원형, 2.4rem 넘는 그림자 blur
- **R-37** `error` — Tailwind 기본 타입·행간·간격·컨테이너 스케일 금지 — 62.5% 루트에서 37.5% 작아진다, rem 임의값을 쓴다
- **R-38** `error` — KRDS 최소 글자 — 1.3rem 미만 금지, body 1.6rem·본문 성격 요소 1.5rem 이상, 단계 밖 크기 경고
- **R-48** `error` — 모바일 우선 — 360px 넘는 모바일 고정 폭 금지, 모바일 기본 열 없는 3열 이상 그리드 경고
- **R-49** `warn` — 공공·관리자 화면의 섹션 세로 여백은 밀도 프리셋의 1.5배를 넘지 않는다(경고)

### BEM 네이밍
- **R-04** `info` — BEM 사용 (5-objects, 6-components 레이어에만 적용)
- **R-05** `error` — element 2단계 중첩 금지 — 평탄화
- **R-06** `error` — 시각적 modifier 금지 — 의미적 이름 사용
- **R-17** `error` — 상태는 ARIA·hidden 속성을 먼저 — ARIA로 표현할 수 없을 때만 BEM modifier, .is-* / .has-* 금지
- **R-18** `error` — modifier 이름은 허용 어휘(contracts/class-naming.json)에서 — 시각적 단어 금지

### HTML/마크업 규칙
- **R-07** `warn` — inline style 금지 — CSS 커스텀 프로퍼티 style="--var: val"은 허용
- **R-08** `warn` — HTML 클래스에도 BEM 2단계 element 금지 (R-05 연동)
- **R-09** `error` — img alt 속성 필수 — 일반 어휘·파일명·연번 alt는 경고
- **R-10** `error` — 인터랙티브 요소는 시맨틱 HTML 사용 — div onclick 금지
- **R-15** `error` — HTML 기본 구조는 기존 인포마인드 사이트 패턴을 우선 유지한다
- **R-23** `error` — 가짜·자리 콘텐츠 금지 — 채움 문구·placeholder 핫링크·'질문 1' 연번 레이블·자리값 제목·지어낸 연락처
- **R-25** `warn` — 섹션 리듬(취향 — 알리기만 한다) — 동일 archetype 3연속·카드형 중첩·archetype 미선언·카드 그리드 남발
- **R-27** `error` — 아이콘은 카탈로그에서 가져온다 — 임의 SVG 삽입 금지
- **R-29** `error` — 마크업의 BEM 클래스는 CSS에 실재해야 한다 — 없는 modifier 금지, 없는 element 경고
- **R-30** `error` — 링크는 실제 목적지와 그 목적지를 말하는 이름을 가진다 — 빈 값·#·javascript: 금지, 더보기만인 이름 경고
- **R-32** `error` — 푸터에 KRDS 명칭 '개인정보 처리방침' 링크를 실제 주소로 둔다 — 옛 명칭 금지, 강조는 그 링크에만
- **R-36** `warn` — 이모지(취향 — 알리기만 한다) — 아이콘·불릿·배지·제목 장식으로 쓴 이모지. 아이콘은 카탈로그(R-27)
- **R-39** `error` — main 안 h1은 하나, 제목 단계를 건너뛰지 않는다
- **R-40** `error` — 공공 화면은 모든 페이지 헤더에 통합검색을 둔다(오류). 공공 메인 첫 화면의 과업 진입과 마케팅 템플릿 섹션은 알리기만 한다
- **R-41** `error` — 브레드크럼·사이드 메뉴는 본문 바로가기 목적지 밖, main 첫 제목은 h1, 3단계 이상 서브는 브레드크럼(오류). 서브 첫 섹션의 비주얼 히어로는 알리기만 한다
- **R-42** `warn` — 히어로 형식(취향 — 알리기만 한다) — 둘 이상이거나 첫 섹션이 아닌 히어로, utility 등급의 히어로, 화면 높이·스크롤 유도 큐
- **R-43** `warn` — 카피 톤(취향 — 알리기만 한다) — 번역투·2인칭 마케팅 문구, '~하세요'로 끝나는 버튼, 공공 화면 느낌표
- **R-44** `warn` — 근거 없는 최상급·공공 화면의 성과 홍보 어조·대비 구문 표어와 해요체·경어 혼용을 경고한다
- **R-45** `error` — 한국어 화면의 영문 전용 UI 레이블, lang 없는 언어 링크, 고르기만 해도 이동하는 select를 쓰지 않는다
- **R-46** `error` — publicIdentity가 required로 확정되지 않으면 공식 배너·운영기관 식별자·정부 상징을 만들지 않는다
- **R-47** `error` — 개인정보 수집 폼은 동의 옆에 목적·항목·보유 기간·거부권을 알리고, 동의를 미리 체크하지 않으며, 주민등록번호를 받지 않는다
- **R-50** `warn` — placeholder에는 예시만 둔다 — '내용을 입력하세요' 같은 빈 안내와 레이블 반복은 경고
- **R-51** `warn` — 템플릿 장식 서명 — 제목 위 eyebrow, 순서가 아닌 01·02 장식 번호, 모든 섹션 등장 효과, 색 있는 굵은 옆선, 아이콘 타일 바로가기 반복은 경고

### 접근성 규칙
- **R-11** `error` — 포커스 스타일 필수 — :focus { outline: none } 금지
- **R-12** `error` — 색상 대비 — 일반 텍스트 4.5:1 이상, 큰 텍스트 3:1 이상
- **R-13** `error` — 터치 영역 최소 44×44px — 터치 입력 기기 기준
- **R-14** `error` — 건너뛰기 링크 필수 — .skip-to-content
- **R-16** `error` — 인터랙티브 컴포넌트는 필수 ARIA 속성을 누락할 수 없다
- **R-21** `error` — html lang 속성 필수 — 문서 기본 언어 명시
- **R-22** `warn` — 모션 최소화 선호 존중과 표현 등급별 모션 예산 — 로더 밖 무한 반복·기능형 화면의 스크롤 진입 모션 금지
- **R-28** `error` — 확대 차단 금지 — viewport에 user-scalable=no·0 또는 maximum-scale 2 미만 금지
- **R-33** `error` — 자동 전환·자동 재생에는 정지 버튼(첫 포커스)이 있어야 하고, 무한 롤링 마키는 쓰지 않는다
<!-- AGENTS_RULES_END -->

---

## 6. 작업 전 자가 점검

코드 한 줄 작성 전:

1. 사이트 유형을 일반사이트/공공서비스/공공기관/CMS·관리자/커머스·예약 중 하나로 판정했는가?
2. 공식 배너, 정부 상징, 운영기관 식별자는 적용 대상이 확인된 경우에만 생성하는가?
3. 사용 색상이 `--color-*`인가?
4. 기본 폰트는 `--font-sans`/`--font-mono` 기준을 따르는가?
5. CSS nesting과 `@apply`를 쓰더라도 결과 CSS가 읽기 쉬운가?
6. 기존 컴포넌트/패턴으로 해결 가능한가?
7. `main` 내부 요소는 section 단위이고 각 section 안에 `.container`가 있는가?
8. 각 section은 heading 또는 `aria-labelledby`/`aria-label`로 접근 가능한 이름을 제공하는가?
9. 인터랙티브 요소는 `<button>`/`<a>`/시맨틱 HTML인가?
10. 이미지 `alt`, 폼 `<label>`, focus 처리 충족?
11. 모바일 터치 영역 44px 이상?
12. 이유 없는 wrapper가 없는가? (자식 하나만 감싸는 `<div>`, 역할이 겹치는 연속 래핑 — `html-semantics.md` § 6.6)

위 12개 중 하나라도 No면 **작성 중단 → 사용자에게 어느 항목이 막히는지 보고** + 옵션 제시.

---

## 7. 참조 파일 (우선순위 순)

| 작업 맥락 | 파일 |
|----------|------|
| 코드 생성 전 사이트 유형 판정 | `references/project-profiles.md` |
| 메인·랜딩의 생성·바닥 교정·사람 판정 | `references/design-intelligence.md`, 서식 `contracts/design-plan.md` (선택 도구: 평가자 지시문 `contracts/render-critique-evaluator.md`, 견본 `assets/exemplars/index.json`) |
| 한국형 메인 레시피·서브 골격·헤더·푸터 | `references/korean-web-patterns.md` |
| 표현 등급·타이포 페어링·팔레트 프리셋·한글 조판 판단 | `references/art-direction.md` |
| 컴포넌트 마크업 작성 (시각/스타일) | `references/krds-components.md` |
| 컴포넌트 마크업 작성 (root/ARIA/키보드) | `references/html-semantics.md` |
| 토큰 결정 (색상·기본 폰트·브레이크포인트) | `references/krds-tokens.md` |
| Tailwind 유틸리티 사용 | `references/tailwind-mapping.md` |
| 접근성 검증 | `references/accessibility.md` |
| 금지 패턴 검토 | `references/forbidden-patterns.md` |
| 새 컴포넌트 스니펫 작성 | `references/snippet-template.md` |
| LLM 컨텍스트 첨부용 | `prompts/context.md`, `prompts/components.md`, `prompts/design-rules.md` |
| 컨트랙트 본체 | `references/CONTRACT.md` |
| 컨트리뷰션 가이드 | `CONTRIBUTING.md` |

---

## 8. 작업 후 검증

```bash
npm run check     # rules.json 규칙 전체 자동 검출
npm run lint      # Stylelint + ESLint
npm run build     # 전체 빌드 (자동 생성물 갱신)
npm run test      # 전체 CI 시뮬레이션 (check + lint + build + a11y)
```

외부 개발팀 프로젝트처럼 infoUX 하네스가 아직 이식되지 않은 경우에도 검증을 생략하지 않는다.

1. 먼저 해당 프로젝트의 `package.json`, CI 설정, README에서 기존 `check`/`lint`/`build`/`test`/`a11y` 명령을 찾아 실행한다.
2. infoUX 전용 `npm run check` 또는 `scripts/check-*`가 없으면, 에이전트가 변경 파일을 직접 점검한다.
3. 직접 점검 최소 항목:
   - raw `hex`/`rgb`/`hsl`, Tailwind raw 컬러 유틸, SCSS 문법, `!important`
   - 핵심 CSS의 `:has()` 의존, `:focus { outline: none }`
   - BEM 2단계 element, 비-BEM 상태 클래스, 시각적 modifier
   - `div/span` 클릭 핸들러, 이미지 `alt`, 폼 `label`, 필수 ARIA, skip link/page shell
   - 모바일 360px 기준 터치 영역 44px 이상, 텍스트 겹침, 가로 overflow
4. 자동 검증을 대체한 항목과 실행하지 못한 항목을 최종 보고에 명시한다.

규칙 위반 발견 시:
1. 즉시 작업 중단
2. 사용자에게 위반 항목·근거 보고
3. 옵션 제시 (토큰 교체, 사용자 확인 필요 등)

---

## 9. 신규 컴포넌트가 필요해 보일 때

기존 컴포넌트 카탈로그를 먼저 확인하되, 프로젝트에 필요한 컴포넌트는 UX팀 판단으로 확장할 수 있다. 카탈로그 확인: `references/krds-components.md`.

신규 필요 시:
1. 기존 컴포넌트 조합으로 해결 가능한지 확인
2. 새 컴포넌트가 더 적절하면 사용자에게 근거 보고
3. 옵션 제시:
   - (a) 일회성 프로젝트 패턴으로 구현
   - (b) 공통 컴포넌트 후보로 등록

공통화 가치가 있으면 코드 주석이나 문서에 `/* TODO: UX팀 정식 컴포넌트화 검토 */`를 남긴다.

---

## 10. 분쟁 시 우선순위

규정 충돌 시 다음 순서:

1. **접근성 (WCAG/KWCAG AA)** — 양보 불가
2. **프로젝트 목적과 사용성** — CMS/관리자 화면은 업무 밀도와 반복 효율 우선
3. **INFOUX 파운데이션** — `tokens/foundation.json`(불변: 색상 스케일·상태색·브레이크포인트) + `tokens/brand.json`(교체: 브랜드 팔레트·본문 폰트) 기준
4. **KRDS 정본** — 접근성·컴포넌트 원칙·색상 참고 기준
5. **프로젝트 스타일** — 프로젝트별 CSS 확장
6. **사용자 명시 지시** — 단, 접근성을 깨면 사용자에게 확인

---

## 11. 출처 / 빌드 정보

- KRDS 공식: https://www.krds.go.kr
- KRDS-uiux GitHub: https://github.com/KRDS-uiux/krds-uiux
- 본 저장소: https://github.com/iux-pub/guide
- 자동 생성된 규칙 섹션(§5)은 `rules.json`이 단일 소스
- 본 파일 갱신: `npm run build:rules`
