# ROLL — Digital Film Cartridge for Mechanical 35mm Cameras

> **Status: Phase 0 package complete → entering Phase 1 (Rev 0.5)**  
> ROLL remains a pre-shipping product concept: zero units for sale, no payments collected. The open engineering package (this repo + site) is published. **Phase 1 benchtop validation uses [filmrail](https://github.com/battlettt/filmrail) as the test mule** — a one-camera DIY film-plane sensor + external sync box on a Pentax K1000 that proves curtain timing and flange focus in public before any self-contained cartridge EVT.

**Live Concept Site:** [https://battlettt.github.io/roll/](https://battlettt.github.io/roll/)  
**Printable Spec Sheet:** [https://battlettt.github.io/roll/spec-sheet.html](https://battlettt.github.io/roll/spec-sheet.html)

---

## Concept Summary

**ROLL** is a self-contained digital film cartridge designed to fit inside the native ISO 1007 supply chamber (`Ø25.4 × 47.5 mm`) and film gate of mechanical 35mm cameras—with **no external battery brick, no rear-door replacement, and zero modification** to the camera body.

- **Optical Sensor Plane Sled (`1.85 mm`):** CNC magnesium-titanium carrier with a 24 MP BSI APS-C CMOS sensor (`23.5 × 15.6 mm`, 12-bit RAW DNG) indexed directly off the camera's inner film guide rails (`±0.05 mm` flange focus target). Full-Frame `36 × 24 mm` tracked on the Rev 2 roadmap.
- **Zero-Mod Shutter Sync:** Four perimeter curtain-edge photodiodes wake the sensor in `< 80 µs` when the mechanical first curtain opens, backed by an optional clip-on hot-shoe X-sync beacon for leaf shutters and Bulb mode.
- **Mechanical Winding Preserved:** Internal 48-slot optical quadrature spool encoder detects film-advance lever strokes to arm each exposure.
- **Self-Contained Power & Storage:** Internal `14430-HV` 750 mAh Li-Ion cell (`220–280` RAW shots/charge), removable microSDXC UHS-II bay (up to 1 TB), BLE 5.3 + Wi-Fi 6 Direct via a glass-filled PEEK RF base window, and magnetic USB-C charging dock.

---

## Interactive Website Features

- **Scroll-Driven & Scrubbable 3D Cartridge Explorer (Three.js):** Orbit on desktop or touch mobile, smoothly separate all 6 internal sub-assemblies (`Canister Shell`, `Sensor Sled`, `PCB Stack`, `Battery Cell`, `MicroSD Bay`, `Sync & Drive Hub`), and click any part for live camera focus and technical readouts.
- **Interactive Camera Compatibility Finder:** Filter and inspect fit clearance, shutter sync behavior, winding mechanics, and 1.5× crop framing notes across 12 classic 35mm bodies.
- **Transparent BOM & Staged Hardware Roadmap:** Itemized subsystem cost model across Prototype (`10`), Pilot (`1,000`), and Scale (`5,000`) volumes.
- **Printable One-Page Spec Sheet & Parametric CAD Downloads:** Direct links to `spec-sheet.html`, `cad/roll-envelope.json`, and `cad/roll-cartridge.scad`.
- **Concept Waitlist Stub:** Honest local-storage interest form with dynamic `mailto:` fallback (zero fake checkout).

---

## Repository Structure

```text
roll/
├── index.html                  # Standalone ROLL marketing & 3D product site
├── src/
│   ├── main.js                 # UI interactions, scroll choreography, camera finder, waitlist
│   ├── cartridge3d.js          # Three.js interactive 3D cartridge & explode assembly
│   ├── data.js                 # Structured subsystem, camera compatibility, BOM, and FAQ data
│   └── styles.css              # Darkroom amber / emulsion silver / shutter steel design system
├── public/
│   ├── favicon.svg             # Cartridge emblem
│   └── spec-sheet.html         # Print-ready one-page engineering specification sheet
├── docs/
│   ├── PRD.md                  # Product requirements, personas, functional targets & non-goals
│   ├── MECHANICAL.md           # ISO 1007 envelope, ±0.05 mm stack-up & thermal architecture
│   ├── ELECTRONICS.md          # System block diagram, optical sync, power tree & RF window
│   ├── BOM.md                  # Itemized Bill of Materials across 10 / 1k / 5k tiers & NRE
│   ├── COMPATIBILITY.md        # 35mm body fit study, clearances & shutter sync matrix
│   └── GO-TO-MARKET.md         # Indie hardware positioning, beta strategy & certifications
├── cad/
│   ├── roll-envelope.json      # Machine-readable parametric dimensions (mm)
│   └── roll-cartridge.scad     # Parametric OpenSCAD model with explode slider
└── .github/workflows/pages.yml # Automated Vite build & GitHub Pages deployment
```

---

## Local Development & Preview

```bash
npm install
npm run dev
```

Build and preview the production static bundle locally:

```bash
npm run build
npx serve dist
```

*(Note: when previewing the built `dist/` folder with CAD & doc links, copy `cad/` and `docs/` into `dist/` just as `.github/workflows/pages.yml` does automatically on GitHub Pages.)*
