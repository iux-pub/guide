# design-page

> **언제 쓰나** — INFOUX 기준으로 새 페이지, 화면, 랜딩, 상세, 목록, 관리자 화면을 설계하거나 구현할 때 사용. 코드 작성 전에 사이트 유형, 사용자 핵심 과업, page shell, section 패턴과 재사용 컴포넌트를 확정한다.

사이트 유형, 핵심 과업, 페이지 유형을 먼저 정한다(`contracts/task-contract.md`). `infoux.json`에 `profile`·`pageTypes`가 있으면 그것이 선언이다.

## 절차

1. 사이트 유형을 판정한다(`references/project-profiles.md`). 서브면 `references/korean-web-patterns.md`(`get_reference("korean-web-patterns")`) §4 서브 골격을 참고한다. 페이지 유형은 `infoux.json` `pageTypes`에 선언한다 — 그래야 검사기가 그 유형의 규칙을 켠다.
2. 사용자의 핵심 과업을 한 문장으로 쓴다.
3. 실제 기관 용어·콘텐츠·사진의 출처(`contentSources`)를 확보한다. 문구를 지어내지 않는다.
4. `references/krds-components.md`에서 재사용할 컴포넌트를 찾는다.
5. `contracts/html-page-contract.json`의 page shell과 section 구조를 따른다.
6. 인터랙티브 위젯이 있으면 `design-widget` 절차를 함께 적용한다.

표현 수위·타이포·팔레트 기준이 필요하면 `get_art_direction(profile)`을 참고한다. 정하지 못한 것이 있으면 가정을 한 줄로 밝히고 진행한다.

## 메인·랜딩이면 생성은 자유롭게, 하네스는 바닥만

`pageType: main`이거나 랜딩이면 위 4·5번(카탈로그·page shell)을 생성 전에 정하지 않는다. `references/design-intelligence.md`(`get_reference("design-intelligence")`) 절차를 따른다.

1. **재료 확보** — 실제 메뉴·콘텐츠(`contentSources`)와 기관 사진(출처·라이선스)을 모은다. 사진이 없으면 실제 비율의 이미지 자리와 교체 목록을 둔다. SVG 그림으로 장면을 지어 메우지 않는다. 외부 AI에 넣을 자료의 정보 등급(N²SF 기밀 C·민감 S·공개 O)을 `docs/design-plan.md` 「재료」에 적는다 — 비공개 표시나 개인정보가 보이는데 승인이 확인되지 않으면 사용자에게 묻는다.
2. **짧은 브리프** — 기관, 1순위 과업, 사용자, 기준 수준, 피할 것을 다섯 줄 이내로 쓴다.
3. **자유 생성** — 브리프와 재료만으로 디자인한다. 구도·색·서체 크기와 굵기·사진 처리·섹션 구성은 생성 모델이 정한다. 옛 형식표·블록 카탈로그·견본·결함 문항을 생성 맥락에 넣지 않는다. 표현 등급은 메인 생성의 상한으로 쓰지 않는다.
4. **바닥 교정** — `npm run check`·`npm run lint` 오류, 접근성·과업 흐름, KRDS 대조, 카피 사실성만 고친다. 오류와 표시 없는 경고를 가장 좁게 고치고 디자인을 다시 하지 않는다. 「취향」 표시가 붙은 경고(섹션 구성·장식·모양·카피 톤)는 고치지 않고 `docs/design-plan.md` 「교정 기록」에 목록으로 남긴다. 오류 규칙과 디자인이 정면으로 부딪치면 지우기 전에 `exceptions[]`에 예외 후보로 올리고 사람에게 넘긴다.
5. **사람 수정과 판정** — 생성 결과는 디자이너가 수정하는 출발점이다. 운영자·발주자가 「승인」 또는 「불통과」와 사유 원문을 `docs/design-plan.md` 「사람 판정」에 적는다. 「승인」이 없으면 `npm run check:release`가 실패한다.

서브·게시판·폼·검색 결과는 위 기본 절차를 따른다. 등급은 기능형~절제형 수위로 낮춘다(`art-direction.md` §1).

## 생성 원칙

- `main` 직계 자식은 목적 기반 `section`이다.
- 각 section은 `.container`와 접근 가능한 이름을 가진다.
- 정부·공공 요소는 `publicIdentity: required`일 때만 생성한다.
- 서브 페이지는 기존 section·컴포넌트 조합으로 해결할 수 있으면 새 block을 만들지 않는다. 메인·랜딩은 카탈로그 조합을 강제하지 않는다.
- 구현 후 검사는 선택을 대신하는 단계가 아니라 마지막 확인 단계다. 검사를 통과한 화면이 좋은 화면이라는 뜻은 아니다.
