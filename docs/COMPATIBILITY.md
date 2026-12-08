# ROLL — 35mm Camera Compatibility Engineering Study

**Document Status:** Rev 0.4 — Mechanical Envelope & Shutter Architecture Analysis  
**Note:** Ratings below reflect mechanical envelope & shutter architecture analysis for Phase 0 CAD. Physical fit verification across all listed bodies occurs in Phase 1–2 using CNC dummy sleds and EVT prototypes.

---

## 1. Compatibility Classification Criteria

Every 35mm camera body is evaluated across four physical dimensions:

1. **Supply Chamber Geometry:** Accepts an ISO 1007 cylinder (`Ø25.2 × 47.2 mm` + `5.4 mm` spindle) on the left supply side (or inverted right side with firmware orientation support).
2. **Film-Channel Clearance (Z-Axis):** Gap between inner guide rails and compressed rear pressure plate must accept the `1.85 mm` sensor sled without door-latch binding.
3. **Shutter Type & Sync Path:**
   - *Focal-Plane Curtain (Horizontal Cloth / Vertical Metal):* Supported natively via ROLL's 4-point perimeter optical curtain-edge photodiode array (`1/2000s – 4s`).
   - *Central Leaf Shutter:* Supported via optional clip-on hot-shoe X-sync micro-beacon or Leaf-Shutter Optical Mode.
4. **Loading Architecture:**
   - *Hinged Rear Door (Tier 1 — Verified Envelope):* Direct drop-in in `< 15 seconds`.
   - *Bottom-Load + Rear Flap (Tier 2 — Adapter / Guide):* Requires included thin Mylar sled insertion jig (e.g., Leica M-series).
   - *Tight / Exotic Geometry (Tier 3 — Limited / Unsupported):* Vacuum ceramic pressure plates (Contax RTS III), ultra-tight pocket channels (`< 1.80 mm`), or motorized auto-load claw cameras that force film sprocket pull.

---

## 2. Camera Fit Matrix (12 Benchmark Bodies)

| Brand & Model | Loading Style | Shutter Type | Est. Channel Clearance | Fit Tier | Sync Mode | Key Notes |
| --- | --- | --- | --- | --- | --- | --- |
| **Nikon FM2 / FM2n / FE2 / FM** | Hinged rear door | Vertical titanium FP (`1s–1/4000s + B`) | `2.35 mm` | **Verified Envelope** | Optical primary; X-sync opt. | Reference mechanical benchmark for Rev 0.4 stack-up |
| **Nikon F3 / F3HP** | Hinged removable door | Horizontal titanium FP (`8s–1/2000s + B`) | `2.45 mm` | **Verified Envelope** | Optical primary | Proprietary flash shoe requires ISO adapter for X-sync beacon |
| **Canon AE-1 / AE-1P / A-1** | Hinged rear door | Horizontal cloth FP (`2s–1/1000s + B`) | `2.20 mm` | **Verified Envelope** | Optical primary | Disable Power Winder A; smooth manual wind |
| **Canon F-1 / New F-1** | Hinged removable door | Horizontal titanium FP (`1s–1/2000s + B`) | `2.35 mm` | **Verified Envelope** | Optical primary / PC-sync | Heavy brass rails yield best infinity-focus repeatability |
| **Pentax K1000 / MX / ME Super** | Hinged rear door | Cloth (K1000/MX) / Metal (ME Super) | `2.05–2.40 mm` | **Verified Envelope** | Optical primary | Fully mechanical K1000/MX needs zero camera battery |
| **Olympus OM-1 / OM-1n / OM-2n** | Hinged rear door | Horizontal cloth FP (`1s–1/1000s + B`) | `2.15 mm` | **Verified Envelope** | Optical primary | OM-2n OTF auto-exposure uses dark-baffle reflection profile in app |
| **Minolta X-700 / XD-11 / SRT-101** | Hinged rear door | Cloth / Vertical metal FP | `2.25 mm` | **Verified Envelope** | Optical primary | Remove Motor Drive 1; SRT-101 fully mechanical |
| **Contax RTS II / 139Q / Aria** | Hinged rear door | Titanium / Metal FP | `2.20 mm` | **Verified Envelope** | Optical primary | **Do NOT use in Contax RTS III** (ceramic vacuum plate) |
| **Yashica FX-3 Super 2000** | Hinged rear door | Vertical metal FP (`1s–1/2000s + B`) | `2.30 mm` | **Verified Envelope** | Optical primary | Accessible mechanical host for C/Y Zeiss optics |
| **Leica M6 / M4-P / M2 / M3** | Bottom plate + rear flap | Horizontal rubberized cloth FP | `1.95 mm` | **Adapter / Guide** | Optical primary / PC-sync | Uses included M-Mount Sled Insertion Jig; 35mm framelines ≈ 50mm on APS-C |
| **Canon Canonet QL17 GIII** | Hinged rear door (QL) | Copal central leaf (`1/4s–1/500s`) | `2.10 mm` | **Adapter / Leaf Mode** | X-sync beacon recommended | QL metal flap must seat gently over sled; 40mm lens ≈ 60mm eq. |
| **Rollei 35 / 35S** | Slide-off rear shell | Compur central leaf (`1/2s–1/500s`) | `1.75 mm` | **Limited (Stretch)** | X-sync beacon required | Inverted cassette orientation + tight `1.75 mm` channel; Rev 1 stretch goal |

---

## 3. Explicitly Unsupported Camera Classes (Rev 1)

- **Motorized Auto-Advance / Point-and-Shoot Bodies (e.g., Contax T2, Yashica T4, Canon EOS Rebel):** Motorized film-sprocket sensors detect stalled film advance and refuse to fire or trigger an automatic rewind motor that could stress the flex bridge.
- **Vacuum Pressure Plate Bodies (Contax RTS III):** Ceramic vacuum suction system is incompatible with a rigid `1.85 mm` sled.
- **Half-Frame 35mm Bodies (Olympus Pen F):** Vertical `18 × 24 mm` gate clips the horizontal `23.5 × 15.6 mm` APS-C sensor orientation.

---

## 4. APS-C Viewfinder Framing Guidance (1.5× Crop)

Because Rev 1 uses a `23.5 × 15.6 mm` APS-C sensor inside a `36 × 24 mm` 35mm gate, the active digital frame covers the central `65.3%` width × `65.0%` height of the optical viewfinder:
- **28 mm lens** → `42 mm` equivalent classic street field of view
- **35 mm lens** → `52.5 mm` equivalent standard normal view
- **50 mm lens** → `75 mm` equivalent short portrait telephoto
- **Interchangeable Focusing Screen SLRs (Nikon F3/FM2, Canon F-1, Olympus OM-1):** ROLL's press/accessory kit includes a laser-cut translucent static-cling viewfinder crop mask (`23.5 × 15.6 mm` etched hairline rectangle) that rests cleanly on the focusing screen without adhesive.
