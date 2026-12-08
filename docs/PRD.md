# ROLL — Product Requirements Document (PRD)

**Document Status:** Rev 0.4 — Concept & Engineering Design Package (Pre-Prototype)  
**Owner:** Marcel (`battlettt`)  
**Product Category:** Self-Contained Digital Film Cartridge for Mechanical 35mm (135) Cameras

---

## 1. Executive Summary

ROLL is a drop-in digital film cartridge designed to fit inside the native supply chamber and film gate of classic mechanical 35mm cameras without replacing the rear door, attaching an external bottom battery pack, or modifying the camera body.

Existing digital conversion kits (such as I'm Back external backs) require removing the original camera door, mounting a bulky tripod-plate electronics brick, and compromising the tactile ergonomics that make vintage SLRs and rangefinders worth shooting. ROLL moves the entire imaging pipeline—APS-C BSI CMOS sensor sled, rigid-flex ISP/wireless PCB, 750 mAh Li-Ion battery, microSDXC bay, and shutter synchronization—inside the standard ISO 1007 135-cassette envelope (`Ø25.4 × 47.5 mm`) plus a `1.85 mm` thin optical sled.

> **Honesty Statement:** ROLL’s Phase 0 concept package is published. Zero units are shipping; no pre-orders are charged. Phase 1 validation is underway via the open [filmrail](https://github.com/battlettt/filmrail) test mule (Pentax K1000 film-plane DIY). Specs below remain design targets until filmrail publishes measured sync and focus proofs.

---

## 2. Target Persona & Problem Statement

### Primary User
- **The Mechanical Analog Photographer:** Owns one or more classic 35mm SLRs or rangefinders (Nikon FM2/F3, Canon AE-1/F-1, Olympus OM-1, Pentax K1000/MX, Minolta X-700, Leica M-series) and loves optical viewfinders, mechanical advance levers, and vintage prime lenses.
- **Core Friction:** Color negative film + lab development + high-resolution scanning now costs $24–$35 per 36-exposure roll ($650–$950 per 1,000 frames), making casual daily practice, lens testing, and rapid iteration prohibitively expensive.
- **Unmet Need:** A reversible, zero-modification digital cartridge that preserves the original weight, silhouette, viewfinder, and wind-lever shooting rhythm, while letting the photographer switch back to Kodak Tri-X or Portra in under 15 seconds.

---

## 3. Core Product Principles

1. **Zero External Brick:** Everything lives inside the closed camera body during shooting. No bottom pack, no rear LCD strapped to the door, no tethering cable required for standard focal-plane SLRs.
2. **100% Non-Destructive Reversibility:** No adhesives, no filing of film rails, no custom back door required. Swap between ROLL and 35mm film in `< 15 s`.
3. **Mechanical Ritual Intact:** Winding the advance lever arms the next frame; aperture and shutter speed stay on the camera's own dials.
4. **RAW-First Independence:** Every capture writes a 12-bit RAW DNG directly to internal microSDXC. A phone is never required in the field.
5. **Honest Physics Over Hype:** Target APS-C (`23.5 × 15.6 mm`, 1.5× crop) on Rev 1 to achieve realistic sled thickness (`1.85 mm`), infinity-focus registration (`±0.05 mm`), and accessible pilot BOM (`~$178`), reserving Full-Frame (`36 × 24 mm`) for Rev 2 stacked-die packaging.

---

## 4. Functional Requirements

| ID | Requirement | Target Specification | Priority |
| --- | --- | --- | --- |
| FR-01 | ISO 1007 Supply Chamber Fit | Canister outer envelope `≤ Ø25.4 mm × 47.5 mm` excluding spindle | P0 |
| FR-02 | Infinity Focus Registration | Sensor silicon plane within `±0.05 mm` of camera inner film guide rails | P0 |
| FR-03 | Zero-Mod Shutter Sync | Optical curtain-edge photodiode array wake-to-capture `< 80 µs` | P0 |
| FR-04 | Leaf Shutter & Bulb Sync | Optional clip-on hot-shoe / PC-sync micro-beacon (`< 150 µs` latency) | P1 |
| FR-05 | Mechanical Advance Detection | Optical quadrature spool encoder registers wind stroke & arms next frame | P0 |
| FR-06 | RAW Local Storage | Removable microSDXC UHS-II bay (up to 1 TB), writes 12-bit compressed DNG | P0 |
| FR-07 | Integrated Power | Internal 14430-HV 750 mAh Li-Ion cell, `≥ 220` RAW shots/charge | P0 |
| FR-08 | External Magnetic Charging | 4-pin recessed gold pogo pads on canister base + USB-C magnetic dock | P0 |
| FR-09 | Wireless Companion Link | BLE 5.3 (ISO, frame counter, battery, GPS EXIF) + Wi-Fi 6 Direct (DNG pull) | P1 |
| FR-10 | Film-Roll Ergonomics | Optional "36-Frame Mode" in app that simulates roll discipline & batch review | P2 |

---

## 5. Non-Functional Requirements

- **Standby Power:** `< 1.8 mW` in armed deep sleep so a loaded cartridge holds charge for `≥ 7 days` inside a camera bag.
- **Thermal Stability:** Burst wake-capture-sleep cycle keeps sensor temperature rise `< 3 °C` over a 36-frame session, preventing dark-current hot-pixel buildup inside an unventilated metal camera.
- **Mass Target:** `52 g ± 4 g` total cartridge mass (comparable to a loaded steel 135 cassette + spool, maintaining authentic camera hand-balance).
- **RF Transmission:** PEEK dielectric base window ensures `≥ -85 dBm` BLE link margin at 2 meters through closed metal camera backs.
- **Regulatory Path:** Designed from day one for FCC Part 15C / CE RED (using pre-certified BLE/Wi-Fi SiP module) and UN38.3 / IEC 62133 lithium cell compliance.

---

## 6. Companion App Scope (iOS / Android — Secondary to Hardware)

ROLL does not require the companion app during shooting. When paired via BLE / Wi-Fi Direct, the app provides:
- Base ISO selection (`100–6400`), custom DX-override tag, and exposure compensation metadata
- Battery telemetry, remaining microSD capacity, and frame counter
- Instant contact-sheet preview of captured rolls with optional monochrome/color film-emulation preview LUTs (non-destructive; DNG untouched)
- Batch DNG transfer to Photos / Files / Lightroom Mobile
- Camera-profile calibration (e.g., Olympus OM-2n OTF reflection compensation, Rollei 35 orientation flip)

---

## 7. Explicit Non-Goals (Rev 1)

- **No Live View / Rear LCD:** Violates the core zero-brick, low-heat, optical-viewfinder ethos.
- **No Video Recording:** Continuous readout exceeds the thermal and battery envelope of a sealed `Ø25.4 mm` canister.
- **No Autofocus or Lens Communication:** Mechanical cameras rely on manual focus and mechanical aperture linkages.
- **No Full-Frame Sensor in Rev 1:** Deferred to Rev 2 pending ultra-thin stacked full-frame die economics and gate clearance.

---

## 8. Key Risks & Validation Gates

1. **Optical Curtain-Edge False Triggers / Slow-Shutter Drift:** Validated first on the [filmrail](https://github.com/battlettt/filmrail) K1000 mule (horizontal cloth), then across Nikon FM2 (vertical titanium) and Canon AE-1 before committing to rigid-flex EVT tooling.
2. **Pressure-Plate Pinching:** Validated across 12 physical camera bodies with feeler gauges and 3D-printed/CNC dummy sleds (`1.85 mm` vs `2.05–2.45 mm` measured channels).
3. **Sensor Package Thickness Sourcing:** Requires early engagement with CMOS sensor distributors for COB / thin-LGA packaging (`≤ 1.15 mm` packaged die height including AR cover glass).
