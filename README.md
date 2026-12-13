## Project Structure

```text
koreallion.onrender.com/
├── /                             index.html (시작 화면: 제목, 게임 방법, 시작 버튼)
│   └── 게임 시작                  /game.html 이동
├── /game.html                    5라운드 게임 화면 (prompts.js + game.js)
│   ├── POST /api/answer          입력 검증·저장 후 { same, total } 통계 반환
│   └── 5라운드 완료               sessionStorage 저장 후 /result.html 이동
├── /result.html                  결과 화면 (result.js: 총점, 평균, 진화 캐릭터, 복기)
│   ├── 다시 하기                  /game.html 재시작
│   └── 처음 화면으로              / 이동
└── /api/
    ├── POST /api/answer          답변 정규화 후 data/answers.json 카운트 누적
    └── GET  /api/stats/:promptId 특정 문제의 다빈도 답변 상위 20개 반환

    rare-answer-game/
├── server.js                     Node.js + Express 웹 서버 및 REST API
├── package.json                  Express 의존성 및 실행 명령 (npm start)
├── data/
│   └── answers.json              문제별 정규화된 답변 및 누적 응답 횟수 저장
└── docs/                         Express 정적 파일 서빙 폴더
    ├── index.html                시작 화면
    ├── game.html                 5라운드 게임 플레이 화면
    ├── result.html               최종 결과 및 라운드별 복기 화면
    ├── style.css                 심해 테마, 고정 HUD, 반응형 레이아웃
    ├── prompts.js                기본 탑재 문제·정답·별칭·희귀도 데이터
    ├── game.js                   랜덤 출제, 타이머, NFD 오타 보정, 수심·API 연동
    ├── result.js                 sessionStorage 결과 파싱 및 화면 렌더링
    └── *.svg (6종)               6단계 진화 픽셀 아트 (plankton ~ krill-gold)


rare-answer-game/
├── server.js                     Node.js + Express web server & REST API
├── package.json                  Express dependency & start script (npm start)
├── data/
│   └── answers.json              persisted answer frequency counts by promptId
└── docs/                         static frontend folder served by Express
    ├── index.html                start screen
    ├── game.html                 5-round gameplay screen
    ├── result.html               final score & 5-round recap screen
    ├── style.css                 deep-sea theme, fixed HUD, responsive layout
    ├── prompts.js                preloaded prompts, answers, aliases & rarity scores
    ├── game.js                   round shuffle, timer, NFD typo fix, depth & API sync
    ├── result.js                 parse sessionStorage & render final summary
    └── *.svg (6 files)           6-tier evolution sprites (plankton to krill-gold)
```
