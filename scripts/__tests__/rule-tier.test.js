const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('fs')
const os = require('os')
const path = require('path')
const { spawnSync } = require('child_process')
const { TASTE_RULES, ruleOf, isTaste } = require('../lib/rule-tier')

const ROOT = path.resolve(__dirname, '..', '..')
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'rules.json'), 'utf8')).rules

test('rule-tier — 취향 목록은 rules.json의 tier: taste와 같고, 취향 규칙은 오류가 아니다', () => {
  assert.deepEqual([...TASTE_RULES].sort(), rules.filter(r => r.tier === 'taste').map(r => r.id).sort())
  for (const r of rules) {
    assert.ok(['floor', 'taste'].includes(r.tier), `${r.id} tier`)
    if (r.tier === 'taste') assert.notEqual(r.severity, 'error', `${r.id} — 취향 규칙은 막지 않는다`)
  }
})

test('rule-tier — 메시지 머리나 넘겨받은 id로 규칙을 읽는다. 묶인 머리는 읽지 않는다', () => {
  assert.equal(ruleOf('[R-34] 글래스'), 'R-34')
  assert.equal(ruleOf('page shell', 'R-15'), 'R-15')
  assert.equal(ruleOf('[R-23·R-43] 카피 검사를 끝내지 못했다'), null)
  assert.equal(isTaste('[R-35] 반경 99rem'), true)
  assert.equal(isTaste('[R-09] <img> alt 속성 누락'), false)
  assert.equal(isTaste('머리 없음', 'R-25'), true)
})

// 납품 메인 한 장으로 본다 — 취향 위반만 있으면 통과하고, 바닥 위반이 하나라도 있으면 막는다
function project(img) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'iux-tier-'))
  const grid = label => `
    <section class="section section--list" aria-label="${label}"><div class="container">
      <article class="card"><div class="card__body">${label} 가</div></article>
      <article class="card"><div class="card__body">${label} 나</div></article>
      <article class="card"><div class="card__body">${label} 다</div></article>
    </div></section>`
  fs.writeFileSync(path.join(dir, 'infoux.json'), JSON.stringify({ profile: 'general-site', pageTypes: { 'index.html': 'main' } }))
  fs.writeFileSync(path.join(dir, 'index.html'), `<!DOCTYPE html>
<html lang="ko">
<head><meta charset="utf-8"><title>해양 연구 소식</title></head>
<body>
  <a href="#main" class="skip-to-content">본문 바로가기</a>
  <header id="header" class="site-header"><div class="container"><a href="/">연구원</a></div></header>
  <main id="main">
    <section class="section section--intro" aria-labelledby="t"><div class="container">
      <h1 id="t" class="bg-clip-text">해양 연구 소식</h1>
      <p class="rounded-[99rem] backdrop-blur-md">이어도 해양과학기지 관측 자료를 공개합니다.</p>
      ${img}
    </div></section>${grid('공지')}${grid('행사')}${grid('채용')}
  </main>
  <footer id="footer" class="site-footer"><div class="container"><nav aria-label="약관 및 정책"><a class="site-footer__link site-footer__link--important" href="/privacy">개인정보 처리방침</a></nav></div></footer>
</body>
</html>`)
  return dir
}
function runBoth(dir) {
  const file = path.join(dir, 'index.html')
  const run = script => spawnSync(process.execPath, [path.join(ROOT, 'scripts', script), file], { cwd: dir, encoding: 'utf8', env: { ...process.env, STRICT: '' } })
  const a = run('check-violations.js')
  const b = run('check-html-structure.js')
  return { status: Math.max(a.status, b.status), out: a.stdout + a.stderr + b.stdout + b.stderr }
}

test('검사기 — 납품 메인에 그라데이션 글자·글래스·알약 반경·카드 그리드 3연속이 있어도 막지 않는다', () => {
  const dir = project('<img src="assets/img/ieodo.jpg" alt="이어도 해양과학기지 전경">')
  try {
    const { status, out } = runBoth(dir)
    assert.equal(status, 0, out)
    for (const id of ['R-34', 'R-35', 'R-25']) assert.match(out, new RegExp(`\\[${id}\\]`), `${id} 경고가 보여야 한다\n${out}`)
    // 색이 아니라 글자로 갈린다 — 훅 출력에서 오류 옆에 있어도 사람이 볼 것으로 읽힌다
    assert.match(out, /\[WARN·취향\]/)
    assert.match(out, /\[WARN·취향 R-25\]/)
    assert.doesNotMatch(out, /\[ERROR/)
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

test('검사기 — 같은 페이지에 alt 없는 이미지가 있으면 막는다', () => {
  const dir = project('<img src="assets/img/ieodo.jpg">')
  try {
    const { status, out } = runBoth(dir)
    assert.equal(status, 2, out)
    assert.match(out, /\[ERROR\][\s\S]*?\[R-09\]/)
    assert.match(out, /\[WARN·취향/, '오류와 함께 나와도 취향 경고는 표시가 붙는다')
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})
