# Warlords of Mars

[![The Vanguard watching the sun rise over Mars. Play Warlords of Mars.](media/mars-sunrise.jpg)](https://zombico.github.io/TF-warlords-of-mars-mojulo-demo/)

**[Play in your browser](https://zombico.github.io/TF-warlords-of-mars-mojulo-demo/)** · [Controls](#controls) · [Run locally](#playing-it-locally)

**Another Rock** opens on K7-C14 in the Main Belt. Someone has already logged a pass. Nobody has settled who owns the claim.

![Vanguard at the first survey beacon with Cole and the industrial cockpit](media/survey-site.jpg)

Out in the asteroid belt, you and your wingman Cole pilot mining frames for the Iron Rose. Read three sites on the rock, then set the Roman Candles that push the ore toward Mars. At Bloomquarry, a mass driver sends the broken rock down to the surface for recovery. Rock Hydra wants your claim.

Choose **Start** to fly your first survey or open the **Mission board** to preview the four chapters. You can play with a gamepad or a keyboard and mouse.

## The prologue

![The mission board with The Survey selected and all four chapters listed](media/mission-board.jpg)

| Chapter | Assignment |
| --- | --- |
| **01 · The Survey** | Learn to boost and dodge at the beacon. Hold each of three readings for ten seconds, clear Rock Hydra’s drones and light the Candles with Cole. |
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
| Mining laser (hold either shoulder) | Q or E | either bumper |
| Rear view (hold) | V | D-pad down |
| Kick | F | right stick press |
| Blade | R | west (X / □) |

![Vanguard firing the mining laser with the heat gauge at 53 percent](media/survey-cutter.jpg)

The stock shoulder mounts share a mining laser. From cold, it runs for four seconds. Let go early to cool it down. If the gauge reaches **VENT**, allow three seconds for cooling and release the trigger before firing again. A custom shoulder loadout restores separate controls for each mount.

Ballistic rounds fill an enemy frame’s stagger bar. When it breaks, you have two seconds to follow up.

## Playing it locally

From the repository root, start a local server and open [the game](http://localhost:8000/game.html).

```bash
python3 -m http.server
```

Use HTTP for the menus, soundtrack and chapter transitions. The chapters share terrain maps and Three.js modules from `assets/shared/`.

## Built with [Mojulo](https://github.com/zombico/mojulo)

- [game.html](game.html) runs the menus, loading screens and results. [levels/](levels/) contains one playable page per chapter.
- [assets/](assets/) holds the original figure bank, menu music and illustrated UI. [media/](media/) contains the screenshots above.
- [recipe/](recipe/) holds the level recipes for `compose_world` and [game.json](recipe/game.json) for `create_game`. The game reference is `sk_py0pw5ufz7-game`.

### Rebuilding the campaign

The checked-in game runs as a static site. The transparent title, scenery and per-level illustrations are packaged in `assets/ui/`. The mappings in `recipe/ui.json` use paths relative to the exported page. Mana draws the text, controls and progress.

This build uses [Mojulo cb995024](https://github.com/zombico/mojulo/tree/cb99502458c44ea2edb35780fc040d33cb179509). With Node 24 and dependencies installed in the adjacent Mojulo checkout’s `control` directory, run these commands from this repository.

```bash
node --max-old-space-size=1450 --expose-gc build-levels.mjs ../mojulo
node pack-assets.mjs
node build-ui.mjs ../mojulo
node verify.mjs
```

The first command regenerates the four chapter recipes and pages. Append a chapter name such as `survey` to rebuild just that chapter. The packer extracts shared assets for browser caching. The UI command reads the compiled chapter contracts and refreshes the illustrated shell while retaining the game’s save keys and chapter gates. For menu-only edits, run the last two commands.

Each destination has a preview and loading image. Edit the English menu names and notes in `recipe/ui.json`. The level lock and completion messages take priority over those notes. The shared Mana layout uses the palette in `assets/ui/menus.css` and the crest in `assets/ui/crest.webp`. The shell applies `assets/ui/hud.css` to same-origin levels as they load. Run the build command after edits to either sheet.
