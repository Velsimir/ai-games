# AI games

Browser games I build with AI agents. Play them here: **https://velsimir.github.io/ai-games/**

[![SCRAP POP](media/scrap-pop/gameplay.gif)](https://velsimir.github.io/ai-games/scrap-pop/)

| Game | What it is |
| --- | --- |
| [SCRAP POP](https://velsimir.github.io/ai-games/scrap-pop/) | First-person shooter where every robot is a match-3 puzzle. Five short levels with a boss, plus an endless mode. Desktop and phone. |

Every game goes through the same loop: mix mechanics, build a prototype on primitives, play it, try
different art styles, then move to production in Three.js or Unity. If it is not fun, the loop starts
again. The code is modular and platform analytics shows what to change next.

Examples of my agents and skills: [unity-claude-agents](https://github.com/Velsimir/unity-claude-agents).

## Adding a game

1. Put the build in its own folder with `index.html` inside. Paths must be relative, libraries local.
2. Put a poster, screenshots and a muted `gameplay.mp4` in `media/<game>/`.
3. Add an entry to `games.js`. The first entry is the featured game.

To run it locally, serve the folder with any static server, for example `python -m http.server`.
