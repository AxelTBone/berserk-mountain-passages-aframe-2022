# The Mountain Passages (A-Frame) — Archived

Three interactive WebXR scenes inspired by *Berserk*. Point-and-click interactions (no WASD movement): toggle lights, trigger SFX, simple prop animations (fairy, cube, “Eye”), and an in-world video screen.

**Live demo:** https://axeltbone.github.io/berserk-mountain-passages-aframe-2022/

---

## Scenes
- **Index / Menu** — `index.html`
  - Pick between the three scenes.
- **Winter Night** — `winternight.html`
  - Campfire toggle, ambient night audio, clickable props.
- **Eclipse** — `eclipse.html`
  - Red ambience, animated “Eye”, ambient track.
- **Winter Morning** — `wintermorning.html`
  - In-world video display (muted autoplay, click to unmute), ambient day audio.

## Controls
- **Mouse** to look (pointer lock).
- **Click** on highlighted/obvious props to interact.
- **Brand of Sacrifice on the sword** acts as **Back** (history back / return to menu).
- Movement is **disabled** by design.

## Features
- Preloaded GLTF assets (`<a-assets>`).
- Ambient zones and one-shot SFX (click to play).
- Particles and light animations for atmosphere.
- In-scene video screen (HTML5 `<video>` via `<a-video>`).
- Desktop and cardboard-style VR button shown by A-Frame.

## Tech
- **A-Frame:** 1.0.4  
- **Components:** `aframe-extras`, `aframe-physics-system`, FPS counter, particle system  
- Static site (HTML/CSS/JS only)

**Asset provenance notice (important):**  
- This project was created as a student assignment in 2022. It includes third-party 3D models, textures, and audio that were collected at the time, mainly from community sites (e.g., Thingiverse). Some original sources are currently unknown. These files are included only for archival/educational purposes.

If you are a rights holder and would like attribution added or an asset removed, please open a GitHub issue on this repository with the asset name and proof of ownership. I will credit or remove the file promptly.
