# AI games

Browser games I build with AI agents. Play them here: **https://velsimir.github.io/ai-games/**

[![SCRAP POP](media/scrap-pop/gameplay.gif)](https://velsimir.github.io/ai-games/scrap-pop/)

| Game | What it is |
| --- | --- |
| [SCRAP POP](https://velsimir.github.io/ai-games/scrap-pop/) | First-person shooter where every robot is a match-3 puzzle. Five short levels with a boss, plus an endless mode. Desktop and phone. |
| [DAMKA](https://velsimir.github.io/ai-games/damka/) | Endless runner on a checkerboard crossed with a boss shooter. Take porcelain chess pieces, then fire the stack at the boss. Desktop and phone. |
| [TRIODOMINO](https://velsimir.github.io/ai-games/triodomino/) | Online dominoes with triangles for 2-4 players. Invite friends by link or play against a bot. Desktop and phone. |
| [THE WORKSHOP](https://velsimir.github.io/ai-games/workshop/) | A calm game about five crafts: restore a painting, sew a dress, bind a book, carve a print, repair a boot. Every step is done by hand. Desktop and phone. |
| [FARLANDS](https://velsimir.github.io/ai-games/farlands/) | A tile-laying board game for 2-4 players: grow a forest kingdom in the sky with friends by link or against bots. Fully based on the rules of the board game Carcassonne, an unofficial example of how they can work on phones and PC. |
| [GRANDPA BELOW](https://velsimir.github.io/ai-games/grandpa-below/) | Pachinko that digs down: pour balls into the pipes and watch them gnaw through sand, ice, lava and honeycomb. Balls merge, mountains get deeper. Desktop and phone. |

Every game goes through the same loop: mix mechanics, build a prototype on primitives, play it, try
different art styles, then move to production in Three.js, Unity, Godot, Unreal or another engine. If it is not fun, the loop starts
again. Bots and automated tests check the balance, and the modular code makes any part easy to swap.

Examples of my agents and skills: [unity-claude-agents](https://github.com/Velsimir/unity-claude-agents).

## Adding a game

1. Put the build in its own folder with `index.html` inside. Paths must be relative, libraries local.
2. Put a poster, screenshots and a muted `gameplay.mp4` in `media/<game>/`.
3. Add an entry to `games.js`. The `made` block holds the time, the before and after shots and who did what. The first entry opens by default, the arrows switch between games, `#<id>` links to one.
4. Add `<script src="../full.js"></script>` before `</body>`: the first press turns on full screen. Its `data-` settings are in the other games.
5. Add its colours to `style.css` as `:root[data-game=<id>]`.

To run it locally, serve the folder with any static server, for example `python -m http.server`.
