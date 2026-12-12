# Warlords of Mars

[![Warlords of Mars](media/banner.jpg)](https://zombico.github.io/TF-warlords-of-mars-mojulo-demo/)

**▶ Play it in your browser: https://zombico.github.io/TF-warlords-of-mars-mojulo-demo/**

A mech game set in the asteroid belt. You are the company's rookie frame pilot: you fly a boosting, quick-dodging
assault frame alongside Cole, your wingman, while the Iron Rose pushes rocks home with its Roman Candles and Rock Hydra
comes for the same rocks. This is the prologue, four chapters long.

- **Chapter 1 · The Survey.** Learn the frame at the first beacon, scan three rocks, fight off Rock Hydra's drones and
  its heavy frame, then set the candles down and light them.
- **Chapter 2 · The Escort.** Defend the burning candles on a broken crag through waves of drones and spider bots, bring
  down a roaming patrol ship by its lift pods, then face the frame that got away from Cole, and its partner, two on two.
- **Chapter 3 · Bloomquarry.** The Iron Rose docks at the company's station outside Mars's orbit, where a mass driver
  throws broken rock down to Mars. Your pay for the first two jobs is in: spend it in the yard's shop and fit your frame
  in the hangar.
- **Chapter 4 · X2-A78.** The patrol's trajectory points to Rock Hydra's own prospect, where scouts report a mobile
  refinery. The briefing shows what they saw; capture the refinery intact. It has other ideas: fortress mode.

Each mission pays. Between missions, the hangar is where you buy parts and fit them: a part you don't own shows its
price, and buying it fits it at once.

Made with [mojulo](https://github.com/zombico/mojulo), every level built from a small recipe.

## Screenshots

**The holo briefing.** Before the Escort, the table shows the crag and what's known: the candles, and a patrol ship on
the Iron Rose's six.

![The holo briefing on the crag](media/briefing.jpg)

**The candles on the crag.** Two Roman Candles burning in the middle of the rock, the spurs round them your cover.

![The candles burning on the crag](media/field.jpg)

**The title.** Nothing loads until you press start.

![The title screen](media/title.jpg)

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
| Shoulders: left, right | Q, E | left bumper, right bumper |
| Kick | F | right stick press |
| Blade | R | west (X / □) |

Ballistic rounds build up an enemy frame's stagger bar; when it breaks, the frame reels for two seconds. Make them count.

## Playing it locally

The game is a static folder. Serve it with any static server and open `game.html`:

```bash
python3 -m http.server
```

Opening `game.html` straight from disk (`file://`) won't load the levels: each level fetches the shared figure files
from `assets/figures/`, which a browser only allows over HTTP. The first visit downloads about 20 MB for Chapter 1; the
figures are cached after that.

## What's in the folder

- `game.html`: the game: its title, menus, loading screen and results.
- `levels/`: the four chapters, one page each.
- `assets/`: the shared figure files and the menu music.
- `recipe/`: the recipes. On any host running mojulo, each `recipe/<ref>.json` mints its level again
  (`compose_world`), and `recipe/game.json` the game (`create_game`).
- `media/`: the images on this page.

Game ref `sk_py0pw5ufz7-game`.

### Rebuilding the illustrated menus

The checked-in game runs as a static site. The transparent title, scenery and per-level illustrations are packaged in `assets/ui/`. The mappings in `recipe/ui.json` use paths relative to the exported page. Mana draws the text, controls and progress.

To repaint the current export, run `node build-ui.mjs ../mojulo` from this folder with Mojulo's `1212-astra-recos-mana-ui` branch. The script reads the resolved contracts and media paths from the current `game.html`, checks the flow and rewrites only that page. After a fresh game export, keep the illustration folder and run the script again.

Each destination has a preview and loading image. Edit the English menu names and notes in `recipe/ui.json`. The level lock and completion messages take priority over those notes. The shared Mana layout uses the palette in `assets/ui/menus.css` and the crest in `assets/ui/crest.webp`. The shell applies `assets/ui/hud.css` to same-origin levels as they load. Run the build command after edits to either sheet.
