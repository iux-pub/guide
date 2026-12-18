---
title: 컨벤션
order: 1
---

인포마인드 UX팀이 합의한 코드 작성 규칙이다. 소스는 `rules.json`이며 `npm run build:rules`로 각 페이지가 자동 생성된다.

## 페이지 목록

| 페이지 | 설명 |
|--------|------|
| [CSS 규칙](/conventions/css-rules/) | 토큰 사용, !important, SCSS 사용 금지 |
| [BEM 네이밍](/conventions/bem/) | CSS 클래스 명명 규칙 |
| [CSS 구조](/conventions/css-structure/) | ITCSS 5레이어 + Tailwind v4 + 토큰 분리 |
| [HTML/마크업 규칙](/conventions/html-rules/) | inline style, alt, 시맨틱 HTML |
| [접근성 규칙](/conventions/a11y-rules/) | 포커스, 대비, 터치 영역 |

## 전체 규칙 목록

<!-- RULES_TABLE_START -->
| ID | 규칙 | 심각도 | 카테고리 |
|----|------|--------|----------|
| R-01 | 색은 어디에 쓰든 var(--color-*)만 — 선언 값·Tailwind 팔레트·흑백·임의값·style 속성 안까지. 간격·크기는 rem 임의값(R-37) | error | [CSS 규칙](/conventions/css-rules/) |
| R-02 | !important 사용 금지 — 부득이한 경우 주석으로 사유 필수 | warn | [CSS 규칙](/conventions/css-rules/) |
| R-03 | SCSS 사용 금지 — 표준 CSS nesting + Tailwind v4 문법 허용 | error | [CSS 규칙](/conventions/css-rules/) |
| R-04 | BEM 사용 (5-objects, 6-components 레이어에만 적용) | info | [BEM 네이밍](/conventions/bem/) |
| R-05 | element 2단계 중첩 금지 — 평탄화 | error | [BEM 네이밍](/conventions/bem/) |
| R-06 | 시각적 modifier 금지 — 의미적 이름 사용 | error | [BEM 네이밍](/conventions/bem/) |
| R-07 | inline style 금지 — CSS 커스텀 프로퍼티 style="--var: val"은 허용 | warn | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-08 | HTML 클래스에도 BEM 2단계 element 금지 (R-05 연동) | warn | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-09 | img alt 속성 필수 — 일반 어휘·파일명·연번 alt는 경고 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-10 | 인터랙티브 요소는 시맨틱 HTML 사용 — div onclick 금지 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-11 | 포커스 스타일 필수 — :focus { outline: none } 금지 | error | [접근성 규칙](/conventions/a11y-rules/) |
| R-12 | 색상 대비 — 일반 텍스트 4.5:1 이상, 큰 텍스트 3:1 이상 | error | [접근성 규칙](/conventions/a11y-rules/) |
| R-13 | 터치 영역 최소 44×44px — 터치 입력 기기 기준 | error | [접근성 규칙](/conventions/a11y-rules/) |
| R-14 | 건너뛰기 링크 필수 — .skip-to-content | error | [접근성 규칙](/conventions/a11y-rules/) |
| R-15 | HTML 기본 구조는 기존 인포마인드 사이트 패턴을 우선 유지한다 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-16 | 인터랙티브 컴포넌트는 필수 ARIA 속성을 누락할 수 없다 | error | [접근성 규칙](/conventions/a11y-rules/) |
| R-17 | 상태는 ARIA·hidden 속성을 먼저 — ARIA로 표현할 수 없을 때만 BEM modifier, .is-* / .has-* 금지 | error | [BEM 네이밍](/conventions/bem/) |
| R-18 | modifier 이름은 허용 어휘(contracts/class-naming.json)에서 — 시각적 단어 금지 | error | [BEM 네이밍](/conventions/bem/) |
| R-19 | 스타일 CSS는 Tailwind v4 @apply 우선 — 토큰 값은 var(--token) 유지 | error | [CSS 규칙](/conventions/css-rules/) |
| R-20 | 호환성 위험 CSS 선택자 금지 — 핵심 CSS에서 :has() 사용 금지 | error | [CSS 규칙](/conventions/css-rules/) |
| R-21 | html lang 속성 필수 — 문서 기본 언어 명시 | error | [접근성 규칙](/conventions/a11y-rules/) |
| R-22 | 모션 최소화 선호 존중과 표현 등급별 모션 예산 — 로더 밖 무한 반복·기능형 화면의 스크롤 진입 모션 금지 | warn | [접근성 규칙](/conventions/a11y-rules/) |
| R-23 | 가짜·자리 콘텐츠 금지 — 채움 문구·placeholder 핫링크·'질문 1' 연번 레이블·자리값 제목·지어낸 연락처 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-24 | 한글 조판 하한 — keep-all 존재 필수·음수 자간(2.4rem 이상 제목 -0.03em 이내 예외)·keep-all 무력화 금지, 1.5 미만 행간 경고(마크업은 오류) | error | [CSS 규칙](/conventions/css-rules/) |
| R-25 | 섹션 리듬(취향 — 알리기만 한다) — 동일 archetype 3연속·카드형 중첩·archetype 미선언·카드 그리드 남발 | warn | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-26 | 폰트 스택 — 1순위는 카탈로그 한글 폰트, 서체는 토큰으로만(font-family 직접값·font-serif·외부 폰트 호스트 금지) | error | [CSS 규칙](/conventions/css-rules/) |
| R-27 | 아이콘은 카탈로그에서 가져온다 — 임의 SVG 삽입 금지 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-28 | 확대 차단 금지 — viewport에 user-scalable=no·0 또는 maximum-scale 2 미만 금지 | error | [접근성 규칙](/conventions/a11y-rules/) |
| R-29 | 마크업의 BEM 클래스는 CSS에 실재해야 한다 — 없는 modifier 금지, 없는 element 경고 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-30 | 링크는 실제 목적지와 그 목적지를 말하는 이름을 가진다 — 빈 값·#·javascript: 금지, 더보기만인 이름 경고 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-31 | 루트 글자 크기는 62.5%로 고정한다 — 다른 값·vw 금지(경고) | warn | [CSS 규칙](/conventions/css-rules/) |
| R-32 | 푸터에 KRDS 명칭 '개인정보 처리방침' 링크를 실제 주소로 둔다 — 옛 명칭 금지, 강조는 그 링크에만 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-33 | 자동 전환·자동 재생에는 정지 버튼(첫 포커스)이 있어야 하고, 무한 롤링 마키는 쓰지 않는다 | error | [접근성 규칙](/conventions/a11y-rules/) |
| R-34 | 장식 효과(취향 — 알리기만 한다) — 장식 그라데이션·그라데이션 글자·글래스(backdrop)·큰 블러·컬러 글로우 그림자 | warn | [CSS 규칙](/conventions/css-rules/) |
| R-35 | 모양(취향 — 알리기만 한다) — KRDS 반경 상한 1.2rem을 넘는 반경, 지정 블록·정사각 원형 밖의 완전 원형, 2.4rem 넘는 그림자 blur | warn | [CSS 규칙](/conventions/css-rules/) |
| R-36 | 이모지(취향 — 알리기만 한다) — 아이콘·불릿·배지·제목 장식으로 쓴 이모지. 아이콘은 카탈로그(R-27) | warn | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-37 | Tailwind 기본 타입·행간·간격·컨테이너 스케일 금지 — 62.5% 루트에서 37.5% 작아진다, rem 임의값을 쓴다 | error | [CSS 규칙](/conventions/css-rules/) |
| R-38 | KRDS 최소 글자 — 1.3rem 미만 금지, body 1.6rem·본문 성격 요소 1.5rem 이상, 단계 밖 크기 경고 | error | [CSS 규칙](/conventions/css-rules/) |
| R-39 | main 안 h1은 하나, 제목 단계를 건너뛰지 않는다 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-40 | 공공 화면은 모든 페이지 헤더에 통합검색을 둔다(오류). 공공 메인 첫 화면의 과업 진입과 마케팅 템플릿 섹션은 알리기만 한다 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-41 | 브레드크럼·사이드 메뉴는 본문 바로가기 목적지 밖, main 첫 제목은 h1, 3단계 이상 서브는 브레드크럼(오류). 서브 첫 섹션의 비주얼 히어로는 알리기만 한다 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-42 | 히어로 형식(취향 — 알리기만 한다) — 둘 이상이거나 첫 섹션이 아닌 히어로, utility 등급의 히어로, 화면 높이·스크롤 유도 큐 | warn | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-43 | 카피 톤(취향 — 알리기만 한다) — 번역투·2인칭 마케팅 문구, '~하세요'로 끝나는 버튼, 공공 화면 느낌표 | warn | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-44 | 근거 없는 최상급·공공 화면의 성과 홍보 어조·대비 구문 표어와 해요체·경어 혼용을 경고한다 | warn | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-45 | 한국어 화면의 영문 전용 UI 레이블, lang 없는 언어 링크, 고르기만 해도 이동하는 select를 쓰지 않는다 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-46 | publicIdentity가 required로 확정되지 않으면 공식 배너·운영기관 식별자·정부 상징을 만들지 않는다 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-47 | 개인정보 수집 폼은 동의 옆에 목적·항목·보유 기간·거부권을 알리고, 동의를 미리 체크하지 않으며, 주민등록번호를 받지 않는다 | error | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-48 | 모바일 우선 — 360px 넘는 모바일 고정 폭 금지, 모바일 기본 열 없는 3열 이상 그리드 경고 | error | [CSS 규칙](/conventions/css-rules/) |
| R-49 | 공공·관리자 화면의 섹션 세로 여백은 밀도 프리셋의 1.5배를 넘지 않는다(경고) | warn | [CSS 규칙](/conventions/css-rules/) |
| R-50 | placeholder에는 예시만 둔다 — '내용을 입력하세요' 같은 빈 안내와 레이블 반복은 경고 | warn | [HTML/마크업 규칙](/conventions/html-rules/) |
| R-51 | 템플릿 장식 서명 — 제목 위 eyebrow, 순서가 아닌 01·02 장식 번호, 모든 섹션 등장 효과, 색 있는 굵은 옆선, 아이콘 타일 바로가기 반복은 경고 | warn | [HTML/마크업 규칙](/conventions/html-rules/) |
<!-- RULES_TABLE_END -->

## 검증 도구

```bash
npm run check           # 위반 패턴 전체 스캔 (check-violations.js)
npm run lint:css        # Stylelint (src/styles/**/*.css)
npm run lint:css:fix    # 자동 수정 가능한 항목 처리
npm run build:rules     # rules.json → 이 페이지들 재생성
```

저장소에 Husky pre-commit 훅이 깔리면 커밋 시 `check-violations.js` + Stylelint가 자동 실행된다(예정).
