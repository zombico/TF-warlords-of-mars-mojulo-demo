# Warlords of Mars

[![The Vanguard watching the sun rise over Mars. Play Warlords of Mars.](media/mars-sunrise.jpg)](https://zombico.github.io/TF-warlords-of-mars-mojulo-demo/)

**[Play in your browser](https://zombico.github.io/TF-warlords-of-mars-mojulo-demo/)** · [Controls](#controls) · [Run locally](#playing-it-locally)

Your first job is to find three good rocks.

Out in the asteroid belt, you and your wingman Cole pilot mining frames for the Iron Rose. You scan the asteroids and light the Roman Candles that push the ore toward Mars. At Bloomquarry, a mass driver sends the broken rock down to the surface for recovery. Rock Hydra wants your claim.

Choose **Start** to fly your first survey or open the **Mission board** to preview the four chapters. You can play with a gamepad or a keyboard and mouse.

## The prologue

![The mission board with The Survey selected and all four chapters listed](media/mission-board.jpg)

| Chapter | Assignment |
| --- | --- |
| **01 · The Survey** | Learn to boost and dodge at the beacon. Scan three rocks, clear Rock Hydra’s drones and light the Candles with Cole. |
| **02 · The Escort** | Keep the Candles burning while the Iron Rose moves the tow. Take out the patrol ship’s lift pods, then back Cole in a two-on-two frame fight. |
| **03 · Bloomquarry** | Dock at the company yard near Mars. Spend your pay on parts and refit your frame in the hangar. |
| **04 · X2-A78** | Follow the patrol’s trail to a mobile refinery. Capture it intact, even after it switches to fortress mode. |

**Hangar tip.** Buying a part fits it immediately. Check the price on any part you don’t own before you commit.

## From the belt to Mars

| Approaching the survey site | The Escort briefing |
| --- | --- |
| ![The Vanguard flies among asteroids as The Survey loads](media/survey-loading.jpg) | ![The holographic map shows the crag and the approaching patrol](media/briefing.jpg) |

![Two Roman Candles burning on the crag during The Escort](media/field.jpg)

The two violet plumes mark the Candles. Use the rock spurs for cover while you defend them.

## Controls

| | Keyboard and mouse | Gamepad |
|---|---|---|
| Move | W A S D | left stick |
| Aim | mouse (click to capture) | right stick |
| Boost (held) | Shift | left stick press |
| Quick boost | C | east (B / ○) |
| Assault boost | X | north (Y / △) |
| Jump, hold to climb | Space | south (A / ✕) |
| Right hand, left hand | left click, right click | right trigger, left trigger |
| Left and right shoulders | Q, E | left bumper, right bumper |
| Kick | F | right stick press |
| Blade | R | west (X / □) |

Ballistic rounds fill an enemy frame’s stagger bar. When it breaks, you have two seconds to follow up.

## Playing it locally

From the repository root, start a local server and open [the game](http://localhost:8000/game.html).

```bash
python3 -m http.server
```

Opening `game.html` straight from disk (`file://`) won't load the levels. Each level fetches the shared figure files
from `assets/figures/`, which a browser only allows over HTTP. The first visit downloads about 20 MB for Chapter 1; the
figures are cached after that.

## Built with [Mojulo](https://github.com/zombico/mojulo)

- [game.html](game.html) runs the menus, loading screens and results. [levels/](levels/) contains one playable page per chapter.
- [assets/](assets/) holds the shared figures, music and illustrated UI. [media/](media/) contains the screenshots above.
- [recipe/](recipe/) holds the level recipes for `compose_world` and [game.json](recipe/game.json) for `create_game`. The game reference is `sk_py0pw5ufz7-game`.

### Rebuilding the illustrated menus

The checked-in game runs as a static site. The transparent title, scenery and per-level illustrations are packaged in `assets/ui/`. The mappings in `recipe/ui.json` use paths relative to the exported page. Mana draws the text, controls and progress.

To repaint the current export, run `node build-ui.mjs ../mojulo` from this folder with Mojulo's `1212-astra-recos-mana-ui` branch. The script reads the resolved contracts and media paths from the current `game.html`, checks the flow and rewrites only that page. After a fresh game export, keep the illustration folder and run the script again.

Each destination has a preview and loading image. Edit the English menu names and notes in `recipe/ui.json`. The level lock and completion messages take priority over those notes. The shared Mana layout uses the palette in `assets/ui/menus.css` and the crest in `assets/ui/crest.webp`. The shell applies `assets/ui/hud.css` to same-origin levels as they load. Run the build command after edits to either sheet.
