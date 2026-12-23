# Avengers Developer Assemble

**A VS Code extension that puts pixel-art heroes in a panel below your code. They react while you work: a passing build, a new error, a commit.**

![Five pixel-art heroes performing their special moves](readmes/avengers-demo.gif)

## Who reacts to what

| When this happens | This hero shows up |
|---|---|
| You open a project | Iron Man lands |
| You save a file (optional) | Spider-Man swings in |
| A build or test task passes | Thor calls the lightning |
| A build fails or a new error appears | Hulk smashes |
| You make a Git commit | Captain America throws his shield |

## In the editor

![The hero panel below the code in VS Code](readmes/avengers-window.png)

## How it works

1. **Listen.** VS Code events such as saves, task results, new errors and commits become one simple event type.
2. **Decide.** A priority queue and a state machine choose who performs next. Cooldowns stop the heroes from interrupting you too often.
3. **Draw.** A sandboxed view draws the sprites on a canvas. It stops drawing when it is hidden.

## Engineering notes

- **Private by design.** No account, no telemetry and no network use. It never stores your code.
- **Tested.** 52 unit tests, plus 14 tests that run inside a real VS Code window.
- **Accessible.** It follows the system's reduced-motion setting and shows still poses instead.
- **Original assets.** Scripts in the project generate every sprite and sound.

## Status

Working private prototype, so the source code is not public.

*Unofficial fan project. Not affiliated with or endorsed by Marvel or Disney. Character names are trademarks of their owners.*
