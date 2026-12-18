# INFOMIND UX Guide System

> KRDS(범정부 UI/UX 디자인 시스템)의 품질 원칙 + INFOMIND 실무 표준의 **단일 소스**.
> 색상 토큰 · 컴포넌트 패턴 · 마크업 스니펫 · AI 컨트랙트(infoUX MCP)를 한 저장소에서 발행한다.
>
> 비공식 — 행정안전부·NIA의 KRDS 보증을 받은 배포물이 아니다. KRDS 기준 원본은 [krds.go.kr](https://www.krds.go.kr)이다.

---

## 역할별 시작

| 역할 | 이동 |
|------|------|
| 새 프로젝트를 시작하는 개발자 | [스타터 키트로 시작](#신규-프로젝트-시작-개발자) |
| 이 표준 저장소를 관리하는 UX팀 | [5분 시작](#5분-시작-ux팀--표준-관리자) |
| 기여하려는 사람 | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| AI 코딩 에이전트로 작업하는 사람 | [예방형 작업 흐름](#ai-코딩-에이전트와-함께-쓰기-다중-llm-호환) |

---

## 신규 프로젝트 시작 (개발자)

```bash
npx create-infomind-ux my-project
cd my-project
npm run dev          # 개발 서버 (http://localhost:8080)
```

명령이 하는 일:
- starter 키트 다운로드 + 압축 해제
- `package.json` 이름 갱신
- `git init` + 초기 커밋
- `npm install` 실행

수동 clone 방식도 가능:
```bash
git clone https://github.com/iux-pub/starter.git my-project
cd my-project && rm -rf .git && git init && npm install && npm run build
```

스타터에 들어 있는 것:
- INFOUX 색상/기본 폰트/브레이크포인트 토큰
- KRDS 기반 컴포넌트 CSS
- infoUX MCP — Claude Code·Codex·Cursor 공통 (`npx -y @infomind-ux/infoux-mcp`)
- MCP `get_workflow` — 페이지·폼·위젯·토큰 작업별 절차
- `AGENTS.md` + `.cursorrules` — Cursor/Aider/Codex 자동 인식
- `contracts/task-contract.md` — 구현 전 판단 계약

브랜드 색상 또는 기본 폰트 변경: `tokens/brand.json` 편집 → `npm run build`. `tokens/foundation.json`은 불변 계층이라 프로젝트에서 고치지 않는다.

> 스타터 저장소: https://github.com/iux-pub/starter
> CLI 저장소: [`cli/`](cli/README.md) (`create-infomind-ux` npm 패키지)

---

## 5분 시작 (UX팀 — 표준 관리자)

```bash
nvm use              # .nvmrc 따라 Node 20
git clone https://github.com/iux-pub/guide.git
cd guide
npm install
npm run dev          # http://localhost:8080
```

표준을 수정한 뒤 발행:

```bash
npm run build              # 전체 재빌드
npm run sync:starter       # 로컬 starter/ 생성물 갱신
npm run sync:starter:push  # 검토 후 iux-pub/starter 원격 배포
```

---

## AI 코딩 에이전트와 함께 쓰기 (다중 LLM 호환)

이 저장소는 어떤 AI 코딩 에이전트를 쓰든 INFOMIND UX Core Rules를 따르도록 설계됐다. KRDS가 최우선 기준이다. 본문·제목 크기와 자간·행간은 KRDS 타이포 표 값만 쓰고(R-38), 프로젝트에 맞게 조정할 수 있는 것은 간격·밀도뿐이다.

### 작업 시작 시 — 자동 적용

저장소에서 UI/CSS/HTML 작업을 시작하면 별도 트리거 없이 infoUX 계약이 발효된다. AI는 구현 전에 `contracts/task-contract.md` 형식으로 다음을 먼저 확정한다.

- 사이트 유형과 사용자의 핵심 과업
- 페이지/section 패턴
- 재사용할 기존 컴포넌트
- 인터랙티브 위젯과 접근성 패턴
- 공공 아이덴티티 적용 여부와 예외

이후 AI는:
- 코드 생성 전 일반사이트/공공서비스/공공기관/CMS·관리자/커머스·예약 중 먼저 판정
- 공식 배너, 정부 상징, 운영기관 식별자는 적용 대상이 확인된 경우에만 생성
- 색상은 토큰만 사용 (raw hex/rgb/hsl 금지)
- 간격·밀도는 프로젝트에 맞게 조정. 본문·제목 크기와 자간·행간은 KRDS 타이포 표 값만 사용 (R-38, `references/korean-web-patterns.md` §5)
- 기존 컴포넌트 패턴 우선 사용, 필요한 컴포넌트는 UX팀 판단으로 확장
- rules.json 규칙 전체 준수 (MCP `get_rules`)
- 위반 발견 시 작업 중단 + 사용자에게 보고

정부 아이덴티티 요소는 모든 프로젝트의 기본값이 아니다. 민간 사이트, 사내 시스템, 일반 CMS에서는 공식 배너·정부 상징·운영기관 식별자를 생성하지 않고 KRDS 접근성/구조/사용성 원칙만 적용한다.

### 도구별 인식 방식

| 도구 | 자동 인식 | 비고 |
|------|-----------|------|
| **Claude Code** | `CLAUDE.md` + infoUX MCP | 필요한 기준을 도구로 직접 조회 |
| **Cursor** | `AGENTS.md` + 경로별 `AGENTS.md` + `.cursorrules` | 자동 |
| **Aider** | `AGENTS.md` | 자동 |
| **OpenAI Codex CLI** | `AGENTS.md` + infoUX MCP | 자동 |
| **Continue.dev** | `AGENTS.md` | 자동 |
| **GitHub Copilot Chat** | `.github/instructions/*.instructions.md` | 파일 경로별 자동 적용 |
| **Hermes Agent** | 사용자가 시스템 프롬프트로 `AGENTS.md` 또는 `prompts/` 주입 | 수동 |

자동 인식 못 하는 LLM은 `prompts/context.md` 또는 `AGENTS.md`를 대화에 첨부.

### 작업별 절차 (MCP `get_workflow`)

작업 절차는 `references/workflows/`가 원본이며 `npm run build:mcp`가 MCP 번들로 발행한다. 스킬 계층은 2026-07-29 폐기했다.

- `init-project`: 스타터 기반 새 프로젝트 초기화, 브랜드 토큰 설정
- `design-page`: 사이트 유형, page shell, section 패턴
- `create-component`: 기존 컴포넌트 검색과 신규 공통화 판단
- `design-form`: label, 도움말, 오류, 제출 흐름
- `design-widget`: ARIA 관계, 키보드, 포커스
- `change-token`: 토큰 영향 범위와 생성물
- `review-ui`: Task Contract와 구현 차이 검토, 납품 전 리뷰

---

## 발행 채널

이 저장소는 단일 소스(SoT). 빌드 산출물이 아래 채널로 배포된다.

| 채널 | 명령 | 도착지 |
|------|------|-------|
| 스타터 키트 로컬 생성 | `npm run sync:starter` | `starter/` |
| 스타터 원격 배포 | `npm run sync:starter:push` | `iux-pub/starter` 저장소 |
| AI 기준 | `npm run build:mcp` | infoUX MCP 번들 (`mcp/data/`) |
| 문서 사이트 | `npm run build` | `_site/` (Eleventy + Pagefind) |
| LLM 컨텍스트 | `npm run build:prompts` | `prompts/*.md` (대화 첨부용) |
| 아이콘 자산 | `npm run icons:build` | `assets/icons/` (스프라이트·폰트·CSS·낱개) |

---

## 아이콘

72종을 세트로 관리한다. 구글 Material Symbols를 씨앗으로 삼고, 없는 아이콘은
스튜디오에서 만들어 사람이 승인한 것만 넣는다.

```html
<svg class="icon" aria-hidden="true">
  <use href="/assets/icons/sprite.svg#search"></use>
</svg>
```

| 하는 일 | 명령 |
|---|---|
| 목록 보기 | `npm run icons:sheet` → `dist/icon-sheet.html` |
| 스튜디오 (찾기·만들기·내보내기) | `bash studio/install-service.sh` → `http://127.0.0.1:4700` |
| 씨앗 추가 반입 | `icon-seed-map.json`에 넣고 `npm run icons:import` |
| 출력 재생성 | `npm run icons:build` (스프라이트·폰트·CSS) |
| 검사 | `npm run check:icons` (`npm run check`에 포함) |

**카탈로그에 없는 아이콘 이름을 지어내지 않는다** (R-27). AI 도구는 MCP
`list_icons`·`get_icon`으로 실재하는 이름만 받는다.

규격은 `contracts/icon-contract.json`, 번호 대장은 `contracts/icon-codepoints.json`이
정본이다. **한 번 부여한 코드포인트는 영구히 고정한다** — 밀리면 이미 납품한
사이트의 아이콘이 전부 다른 그림으로 바뀐다.

자세한 사용법은 [`studio/README.md`](studio/README.md).

---

## 일상 명령어

| 명령 | 용도 |
|------|------|
| `npm run dev` | 개발 서버 (Tailwind 워치 + Eleventy 서브) |
| `npm run build` | 전체 빌드 (토큰 → 아이콘 → 규칙·프로필·아트디렉션 → CSS → 프롬프트·레퍼런스 → MCP 번들 → 사이트) |
| `npm run check` | 컨트랙트 위반(rules.json 전체) 자동 검출 |
| `npm run lint` | Stylelint + ESLint |
| `npm run test` | 전체 CI 시뮬레이션 (check + lint + build + a11y) |

세부 빌드 단계(`build:tokens`, `build:rules`, `build:prompts`, `build:references`, `build:mcp` 등)는 `package.json` 참조. 평소엔 `npm run build` 하나면 충분.

### 하네스 강제 계층

1. Task Contract가 구현 전에 사이트 유형, 사용자 과업, 재사용 패턴과 위젯을 확정한다.
2. MCP `get_workflow`(작업별 절차)와 경로별 `AGENTS.md`/Copilot instructions가 필요한 규칙만 제공한다.
3. 기존 컴포넌트 카탈로그와 승인 패턴을 조합해 첫 생성의 준수율을 높인다.
4. `rules.json`과 `contracts/`가 기계 판독 가능한 계약을 제공한다.
5. 정적 검사와 CI는 예방 흐름이 실패했을 때 배포를 막는 마지막 안전망으로 동작한다.

자동 접근성 검사는 전체 WCAG 판단을 대체하지 않는다. 키보드 탭 순서, 스크린리더 읽기 순서, 실기기 브라우저는 수동 QA로 남기고 최종 보고에 구분해 적는다.

---

## 프로젝트 구조

```
tokens/                   디자인 토큰 단일 소스
  foundation.json         불변 계층 — gray·상태색·의미 토큰·브레이크포인트 (프로젝트에서 수정 금지)
  brand.json              교체 계층 — 브랜드 팔레트 + 기본 폰트 (프로젝트가 고치는 유일한 토큰 파일)
  build/tokens.css        자동 생성 — 직접 수정 금지

src/styles/               CSS 소스 (ITCSS 5레이어 + Tailwind v4)
  6-components/           KRDS 기반 UI 컴포넌트 (BEM)
src/snippets/             마크업 스니펫 (LLM 참조)
src/playground/           컴포넌트 미리보기 HTML

references/               기준 본체 — CONTRACT · krds-* · html-semantics · accessibility ·
                          forbidden-patterns · art-direction · trade-off-rules · workflows/
                          (스킬 계층은 2026-07-29 폐기 — MCP 번들로 발행)
mcp/                       infoUX MCP 서버 — 팀원 배포 단일 경로
contracts/                 Task Contract + HTML Page Contract
.github/instructions/      Copilot 파일 경로별 지시

site/                     문서 사이트 (Eleventy 소스)
prompts/                  LLM 컨텍스트 묶음 (대화 첨부용)
starter/                  스타터 키트 (sync:starter로 배포)
scripts/                  빌드/검사 스크립트
rules.json                코딩 규칙 단일 소스
AGENTS.md                 모든 에이전트가 따르는 계약 (CLAUDE.md가 불러온다)
```

---

## 기술 스택

- **CSS Framework**: Tailwind v4
- **방법론**: ITCSS 5-layer + BEM (5-objects · 6-components 한정)
- **CSS 작성**: 표준 CSS nesting + Tailwind v4 문법(`@apply`, `@theme`, `@utility`) 허용
- **토큰**: 색상/상태 + 기본 폰트 + 브레이크포인트 토큰은 강제, 간격/크기/타이포 스케일은 직접값
- **HTML 골격**: 큰 영역은 `header/main/footer`, `main` 안은 `section > .container` 구조. 컴포넌트화는 section 단위
- **문서 사이트**: Eleventy 3.x + Nunjucks + Pagefind
- **린팅**: Stylelint + 자체 검사기 (`check-violations.js` + `check-html-structure.js`)
- **접근성**: pa11y-ci + axe-core (KWCAG/WCAG 2.1 AA)
- **브라우저 기준**: `browserslist`로 Chrome/Safari/Firefox/Edge 최신 2개 + Samsung Internet 최신, IE 미지원
- **Node**: 20 LTS (`.nvmrc` 락)

---

## 코딩 규칙 (요약)

`rules.json`이 단일 소스. `npm run check`가 자동 검출. 전체 규칙은 [`/conventions/`](http://localhost:8080/conventions/) 또는 `CLAUDE.md` 참조.

| 규칙 | 영역 | 내용 |
|------|------|------|
| R-01 | css | 색은 어디에 쓰든 `var(--color-*)`만. 간격·크기는 rem 임의값(R-37) |
| R-05 / R-08 | bem | element 2단계 중첩 금지 (`.card__body__title`은 `.card__title`로) |
| R-06 / R-18 | bem | modifier는 의미적 — `--blue`/`--big` 등 시각 단어 금지 |
| R-09 / R-10 | html | `<img alt>` 필수 · `div/span 클릭 핸들러 패턴` 금지 |
| R-11 ~ R-13 | a11y | 포커스 스타일 · 색상 대비 4.5:1 · 터치 영역 44×44px |
| R-14 | a11y | `.skip-to-content` 필수 |
| R-15 | html | HTML 기본 구조는 기존 인포마인드 사이트 패턴 우선 |
| R-16 | a11y | 인터랙티브 위젯 필수 ARIA 누락 금지 |
| R-17 | bem | 상태는 ARIA·hidden 속성을 먼저. ARIA로 표현할 수 없을 때만 BEM modifier — `.is-*`/`.has-*` 금지 |

---

## 갱신 흐름

```
KRDS 새 버전 또는 UX팀 기준 변경
   ↓
tokens/foundation.json 갱신   (UX팀 표준 관리자만. 프로젝트는 tokens/brand.json만 고친다)
   ↓
npm run build  ← 토큰·규칙·CSS·프롬프트·레퍼런스·MCP 번들·사이트 전체 재빌드
   ↓
npm run sync:starter        → 로컬 starter/ 생성물 갱신
npm run sync:starter:push   → 검토 후 iux-pub/starter 푸시
npm run build:mcp      → MCP 번들 갱신 (팀원은 등록만으로 최신 기준 사용)
```

---

## 더 알아보기

| 자료 | 위치 |
|------|------|
| **상세 시작 가이드** (트러블슈팅 · FAQ · AI 에이전트 셋업) | [`docs/getting-started.md`](docs/getting-started.md) |
| **컨트리뷰터 가이드** | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| **다중 LLM 컨트랙트** (Cursor · Aider · Codex · Hermes 등) | [`AGENTS.md`](AGENTS.md) |
| **Claude Code 자동 컨텍스트** | [`CLAUDE.md`](CLAUDE.md) |
| 신규 컴포넌트 작성 가이드 | `references/snippet-template.md` |
| HTML 구조 매핑 (Root/ARIA/키보드) | `references/html-semantics.md` |
| 토큰 카탈로그 | `references/krds-tokens.md` |
| 컴포넌트 카탈로그 | `references/krds-components.md` |
| Tailwind v4 매핑 | `references/tailwind-mapping.md` |
| 접근성 컨트랙트 | `references/accessibility.md` |
| 금지 패턴 | `references/forbidden-patterns.md` |
| KRDS 원본 정리 | `references/krds-source.md` |
| KRDS 공식 | https://www.krds.go.kr |

---

## 라이선스

Internal use only — INFOMIND UX Team
