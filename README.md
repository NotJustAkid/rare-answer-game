## Project Structure

```text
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
