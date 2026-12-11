# 접근성 — infoUX 강제 규정

KRDS는 **WCAG 2.1 Level AA 이상 + KWCAG 2.1/2.2** 준수를 강제한다. infoUX 컨트랙트도 이를 그대로 따른다. WCAG 2.2에서 새로 생긴 항목은 §11에 모았다.

---

## 1. 색상 대비 (필수)

| 텍스트 종류 | AA 최소 | AAA 권장 |
|------------|--------|---------|
| 일반 텍스트 (18pt 미만 / 14pt bold 미만) | **4.5:1** | 7:1 |
| 큰 텍스트 (18pt+ 또는 14pt bold+) | **3:1** | 4.5:1 |
| UI 컴포넌트 (버튼·아이콘) | **3:1** | — |
| 아이콘 (장식이 아닌 의미) | **3:1** | 7:1 (고대비 모드) |

### 매직넘버 50 규칙 (KRDS)

KRDS 색상 단계에서 **두 단계 차이가 50 이상이면 4.5:1 자동 충족**.
- 예: `gray.10` (#e6e8ea) ↔ `gray.60` (#58616a) → 차이 50 → AA 충족
- 예: `gray.5` (#f4f5f6) ↔ `gray.50` (#6d7882) → 차이 45 → 검증 필요

토큰 시맨틱 별칭 (`--color-text-*`)을 쓰면 KRDS가 이미 AA를 보장하는 조합으로 만들어졌다.

---

## 2. 포커스 (필수)

```css
/* ❌ 절대 금지 */
:focus { outline: none; }
button:focus { outline: 0; }

/* ✅ KRDS 기본 — reset.css 전역 처리됨 */
:focus-visible {
  outline: 0.4rem solid var(--color-border-primary);
  outline-offset: 2px;
}
```

- **모든 인터랙티브 요소**: `<button>` `<a>` `<input>` `<select>` `<textarea>` `[tabindex]` `[contenteditable]`
- 두께: **4px**
- 색상: `var(--color-border-primary)` (KRDS primary)
- offset: 2px (요소 윤곽이 보이도록)

---

## 3. 터치/클릭 영역 (필수)

| 컨텍스트 | 최소 크기 |
|---------|----------|
| 모바일 | **44 × 44px** (`min-h-[4.4rem]`·`min-w-[4.4rem]`, R-13) |
| 데스크탑 dense UI | 32 × 32px (KRDS xsmall) 허용 |
| 권장 기본 | 48 × 48px (KRDS medium = button medium 기본) |

작은 시각 요소(체크박스 24×24, 토글 트랙 44×24)에서 터치 영역 확보:
- `<label>`로 감싸 클릭 영역 확장
- `min-h-[4.4rem]`(CSS 직접값이면 `min-height: 4.4rem`)을 준다. 터치 영역 토큰은 없다 — rem 직접값을 쓴다

---

## 4. 시맨틱 HTML (필수)

| 의도 | 사용 |
|------|------|
| 클릭 액션 | `<button type="button">` |
| 페이지 이동 | `<a href="...">` |
| 폼 제출 | `<button type="submit">` 또는 `<form>` |
| 헤더 | `<header>` |
| 푸터 | `<footer>` |
| 내비게이션 | `<nav aria-label="...">` |
| 본문 영역 | `<main>` (페이지당 하나) |
| 독립 콘텐츠 | `<article>` |
| 관련 섹션 | `<section>` (제목 필수) |
| 보조 콘텐츠 | `<aside>` |

**`div/span 클릭 핸들러 패턴` 절대 금지.** 클릭 가능한 요소는 button 또는 a.

### 새 창 링크 (KWCAG)

`target="_blank"`는 사용자가 예측하지 못한 맥락 전환이다 — **열기 전에 예고한다.**

```html
<!-- 텍스트에 고지 -->
<a href="..." target="_blank" rel="noopener">이용약관 <span class="sr-only">(새 창 열림)</span></a>

<!-- 아이콘으로 고지할 때 — 아이콘은 장식, 고지는 텍스트가 담당 -->
<a href="..." target="_blank" rel="noopener" aria-label="이용약관 (새 창 열림)">
  이용약관 <svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#external-link"></use></svg>
</a>
```

- `target="_blank"`에는 `rel="noopener"` 필수
- 고지는 시각(아이콘·문구)과 스크린리더(`sr-only`·`aria-label`) 양쪽에 전달한다
- 아이콘은 카탈로그 스프라이트에서 가져온다(R-27, `src/snippets/icon.md`). 아이콘은 `aria-hidden="true"`로 숨기고 뜻은 텍스트가 전한다
- 예고 없는 새 창은 KWCAG 심사에서 걸린다 — 꼭 필요한 곳에만 쓰고, 기본은 같은 창 이동

---

## 5. 폼 접근성

### 레이블 연결

```html
<!-- ✅ -->
<label for="email">이메일</label>
<input type="email" id="email">

<!-- ❌ placeholder만으로 레이블 대체 -->
<input type="email" placeholder="이메일">
```

### 필수 표시

```html
<label for="name">
  이름
  <span class="form-field__required" aria-label="필수">*</span>
</label>
<input type="text" id="name" required>
```

### 에러 안내

```html
<input type="email" id="email" aria-invalid="true" aria-describedby="email-error">
<p id="email-error" class="form-field__message form-field__message--error">
  올바른 이메일 형식이 아닙니다
</p>
```

### 라디오 그룹

```html
<fieldset>
  <legend class="form-field__label">결제 수단</legend>
  <label class="radio">...</label>
  <label class="radio">...</label>
</fieldset>
```

---

## 6. ARIA 속성 — 핵심 패턴

### 현재 상태

| 속성 | 용도 |
|------|------|
| `aria-current="page"` | 현재 페이지 (메뉴, breadcrumb) |
| `aria-current="step"` | 현재 단계 (step-indicator) |
| `aria-selected="true"` | 선택됨 (tab, table row) |
| `aria-checked="true"` | 체크됨 (custom checkbox 시 — native input 사용 시 불필요) |
| `aria-expanded="true|false"` | 펼침 (disclosure, dropdown, accordion) |
| `aria-pressed="true|false"` | 토글 버튼 ON 상태 |
| `aria-hidden="true"` | 시각만 (장식 아이콘) |
| `aria-disabled="true"` | 비활성 (disabled 속성과 같이 사용) |
| `aria-invalid="true"` | 검증 실패 |

### 라이브 영역

| 속성 | 용도 |
|------|------|
| `role="alert"` + `aria-live="assertive"` | 즉시 안내 (오류, 긴급) |
| `role="status"` + `aria-live="polite"` | 정중한 안내 (저장 완료, 로딩) |

### 다이얼로그

```html
<div role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <h2 id="modal-title">...</h2>
</div>
```

### 컨트롤 연결

| 속성 | 용도 |
|------|------|
| `aria-controls="패널id"` | 트리거 → 제어 대상 |
| `aria-haspopup="true"` | 팝업/드롭다운 트리거 |
| `aria-describedby="설명id"` | 추가 설명 연결 (보조설명, 에러) |
| `aria-labelledby="제목id"` | 레이블 대체 (단, label 더 우선) |
| `aria-label="..."` | 레이블 대체 (텍스트 없는 아이콘 버튼) |

---

## 7. 키보드 네비게이션 (필수)

| 컴포넌트 | 키 |
|---------|-----|
| Modal | `Esc` 닫기, `Tab` 트랩 (포커스 가두기) |
| Dropdown | `Esc` 닫기, `↑↓` 이동, `Enter` 선택 |
| Tab (KRDS) | `Tab`·`Shift+Tab`으로 모든 탭에 닿는다. `Enter`·`Space`·클릭으로 선택(수동). `←→`·`Home/End`는 초점만 옮기는 보조 수단 |
| Accordion | `Tab` 항목 간 이동, `Space/Enter` 펼침 |
| Calendar | `←→` 일, `↑↓` 주, `Page Up/Down` 월, `Home/End` 주 시작/끝 |
| Carousel | `Tab`으로 컨트롤과 현재 슬라이드를 지난다. `Enter`·`Space`로 정지/재생·이전·다음 버튼 실행. 점(식별자) 그룹에서 `←→`로 이전/다음 슬라이드. 초점이 들어오면 자동 회전이 멈춘다 |

모든 인터랙티브 요소는 **마우스만으로 가능한 모든 것이 키보드로도 가능**해야 한다.

---

## 8. 스크린 리더

- 모든 페이지에 **Skip Link** (`.skip-to-content`) — 본문으로 바로 이동
- 페이지 제목(`<h1>`) 페이지당 1개
- 헤딩 레벨 순서 지키기 (`<h1>` → `<h2>` → `<h3>`, 건너뛰지 않기)
- `<nav>`에 `aria-label`로 식별 (페이지에 nav가 여러 개면 필수)
- 장식 아이콘은 `aria-hidden="true"`

---

## 9. 동작·모션

- `prefers-reduced-motion: reduce` 미디어 쿼리로 **자동 비활성화** — 불필요한 transition·animation은 모션 감소 시 제거
- 캐러셀 자동 회전은 조건부로 허용한다(R-33, WCAG 2.2.2). 기본은 끄고, 지정할 때만 켠다. 켜면 아래를 모두 지킨다 — 정본은 `references/korean-web-patterns.md` §8 캐러셀 규칙과 `src/snippets/carousel.md`
  - 정지/재생 버튼이 캐러셀의 첫 상호작용 요소다
  - 키보드 초점이 들어오면 멈추고, 사용자가 재생을 누르기 전에는 다시 돌지 않는다. 마우스를 올려도 멈춘다
  - 슬라이드는 5장 이내다. 6건 이상이면 목록과 전체 목록 링크를 쓴다
  - `prefers-reduced-motion: reduce`면 자동 회전을 시작하지 않는다
- 무한 롤링 마키는 쓰지 않는다(R-33). 영상은 자동 재생하지 않는다(KRDS, `references/korean-web-patterns.md` §8)
- **초당 3회를 넘는 번쩍임 금지** — WCAG 2.3.1 / KWCAG 광과민성 발작 예방. 점멸 배너·경고 강조·로딩 효과 전부 해당하며, 예외 없이 금지다

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 10. 다크/고대비 모드

KRDS는 **light + high-contrast** 두 모드 시스템 차원에서 지원.

```html
<!-- 토글 -->
<html data-color-mode="high-contrast">
```

- 컴포넌트 코드는 **모드 분기 작성 금지** — 토큰이 자동 분기됨
- 새 토큰 추가 시 light + high-contrast **양쪽 모드 정의 필수**

---

## 11. WCAG 2.2 추가 항목

번호는 WCAG 2.2 성공 기준이다. KWCAG 2.2는 항목 번호 체계가 다르다 — 인증 심사 전에는 KWCAG 2.2 원문 항목과 대조한다. 2026년 접근성 품질인증 심사는 KWCAG 2.2 기준이다.

자동 검사(pa11y)는 이 가운데 2.5.8만 본다(`.pa11yci.js` `rules: ['target-size']`). 나머지는 사람이 확인한다.

| 기준 | 내용 | 확인 방법 |
|------|------|----------|
| 2.4.11 초점 가림 방지(최소) | 초점 받은 요소가 고정 헤더·쿠키 배너·하단 고정 바에 완전히 가려지지 않는다 | Tab으로 끝까지 이동하며 확인. 고정 헤더가 있으면 `scroll-padding-top`을 준다 |
| 2.5.7 끌기 동작 | 끌어서 하는 일(슬라이더·정렬·지도 이동)에 버튼·입력 같은 한 번 누르기 대안이 있다 | 마우스 끌기 없이 같은 일을 끝내 본다 |
| 2.5.8 표적 크기(최소) | 누르는 표적이 24×24px 이상이거나 간격으로 그만큼 떨어져 있다. infoUX는 모바일 44px(R-13)로 더 높게 둔다 | 자동(axe `target-size`) + 360 폭 수동 |
| 3.2.6 일관된 도움말 | 문의처·도움말·챗봇 링크가 페이지마다 같은 자리, 같은 순서에 있다 | 메인·서브 두세 쪽을 견준다 |
| 3.3.7 중복 입력 방지 | 같은 과정에서 이미 넣은 값을 다시 입력하게 하지 않는다(자동 채움이나 선택 제공) | 다단계 폼을 끝까지 진행 |
| 3.3.8 접근 가능한 인증(최소) | 로그인에 기억·전사 퍼즐만 요구하지 않는다. 붙여넣기·비밀번호 관리자를 막지 않는다 | 인증 화면에서 붙여넣기 시험 |

---

## 자가 점검 체크리스트

페이지·컴포넌트 작성 후 PR 올리기 전:

- [ ] 모든 색상이 KRDS 토큰 (raw hex/rgb 0건)?
- [ ] 모든 인터랙티브 요소가 시맨틱 HTML (`<button>`/`<a>`)?
- [ ] 모든 `<img>`에 `alt` 속성?
- [ ] 모든 폼 요소가 `<label for>` + `id` 연결?
- [ ] focus-visible 처리 (`:focus { outline: none }` 0건)?
- [ ] 터치 영역 44px 이상 (모바일)?
- [ ] 키보드 네비게이션 작동 (Tab, Enter, Esc, 화살표)?
- [ ] ARIA 속성 정확 (`aria-current`, `aria-selected`, `aria-expanded`, `aria-label`)?
- [ ] 헤딩 레벨 순서 준수 (h1 → h2 → h3)?
- [ ] Skip link 제공?
- [ ] 다크/고대비 토글 시 깨지지 않음 (raw 색 0건이면 자동)?
- [ ] `prefers-reduced-motion` 대응?
- [ ] `target="_blank"` 링크에 새 창 예고 + `rel="noopener"`?
- [ ] 초당 3회 넘는 번쩍임 0건?
- [ ] 초점 받은 요소가 고정 헤더·배너에 가려지지 않음 (2.4.11)?
- [ ] 끌기 동작에 한 번 누르기 대안 (2.5.7)?

위 16개 중 하나라도 No → 작업 미완으로 간주.
