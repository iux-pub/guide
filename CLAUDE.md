# CLAUDE.md — infoUX 하네스

@AGENTS.md

이 저장소의 계약은 `AGENTS.md` 하나다. 위 줄이 그 파일을 불러온다. 내용이 보이지 않으면 `AGENTS.md`를 먼저 읽는다. 절차의 단일 원본은 `contracts/agent-workflow.json`이고, Claude는 Codex 및 다른 에이전트와 같은 순서를 따른다.

Claude Code에서 다른 점은 둘이다.

- 파일을 고치면 훅(`.claude/settings.json` → `scripts/hooks/post-edit.js`)이 그 파일을 검사한다. 오류만 돌아온다. 훅을 끄거나 실패를 숨기지 않는다.
- 기준 문서는 infoUX MCP(`npx -y @infomind-ux/infoux-mcp`)의 `get_workflow`·`get_reference`·`get_rules`로도 받을 수 있다. 이 저장소 안에서는 `references/`를 직접 읽어도 된다.
