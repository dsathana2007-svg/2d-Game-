# Bonsai Height Mystery: The Miniature Garden Challenge

A 2D educational HTML5 Canvas game where players act as a tree detective and master botanist to measure bonsai heights using a virtual hypsometer, trigonometry, and growth records.

## How to Play

1. Open `index.html` in any modern browser (or serve the folder locally).
2. Adjust your **Baseline Distance (`d`)** using the distance slider or **Left / Right** arrow keys.
3. Aim the **Hypsometer Elevation Angle (`θ`)** by dragging on the canvas, using the angle slider, or pressing **Up / Down** arrow keys until the red laser touches the bonsai's crown apex.
4. Calculate the height using the live trigonometry readout:
   `H = h0 + d * tan(theta)`
   (where eye level `h0 = 12.0 cm`).
5. Enter your measured height in centimeters and click **Verify** (or press **Enter**) to earn up to 3 stars per case.

## Features

- 6 unique bonsai mystery cases (*Juniper*, *Maple*, *Black Pine*, *Ficus*, *Cedar*, and *Sakura*)
- Interactive Canvas hypsometer with live right-triangle elevation overlay and metric scale
- Botanist Growth Records notebook modal with historical measurements and quick case jumping
- Procedural Web Audio feedback and particle celebrations
- Local progress persistence (`localStorage`)

## Verification

Run the static integrity and trigonometry check:

```powershell
python tests/verify_game.py
```
