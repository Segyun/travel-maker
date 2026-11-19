# Travel Maker

동행자들의 취향을 분석하고, AI가 공통·분리·번갈아 일정으로 조율해 지도 위 하나의 여행길로 보여주는 서비스 (일본 여행 대상).

## 저장소 구조
- `gdg-frontend/`: React + Vite 프론트엔드 (`npm run dev`, `npm run build`, `npm run lint`(oxlint))
- `gdg-AI/`: AI 일정 생성 (Python, LangChain, Gemini). 아직 비어 있음
- `docs/core-documents/`: 기획안 원본 (.docx)

## 기획 (항상 참고)
@.claude/docs/overview.md
@.claude/docs/user-flow.md

## 참고 문서 (필요할 때 읽기)
- 기능 명세 (MVP / 부차 기능, AI 활용): `.claude/docs/features.md`
- 기술 스택 & 역할 분담: `.claude/docs/team.md`

## 작업 규칙
- 코드를 작성·수정·리뷰할 때는 항상 `andrej-karpathy-skills:karpathy-guidelines` 스킬을 먼저 불러와 따른다.
- 화면은 `user-flow.md`의 화면 ID(S01~S17)로 부른다.
- S16, S17(커뮤니티)은 후순위다. 요청이 없으면 구현하지 않는다.
- 기획 문서에서 기술 스택에 Tailwind CSS가 있지만, 현재 `gdg-frontend`에는 설치되어 있지 않다(일반 CSS 사용). 도입하려면 먼저 확인받는다.
