# ROLL — Go-To-Market Strategy & Indie Launch Plan

**Document Status:** Rev 0.4 — Concept Product Strategy  
**Positioning:** Premium Indie Hardware — Self-Contained Digital Film for Mechanical 35mm Photographers

---

## 1. Market Positioning & Competitive Landscape

The analog resurgence created millions of active mechanical 35mm camera owners—and simultaneously pushed color film + lab processing + scanning to `$24–$35` per 36-frame roll. Existing alternatives force awkward compromises:

1. **Shooting 100% Film:** Unmatched look, but `$650–$950` per 1,000 exposures discourages daily practice and experimental lens testing.
2. **External-Pack Digital Backs (e.g., I'm Back Roll / I'm Back 35):** Prove real demand exists, but rely on external tripod-mounted plastic electronics modules, rear LCDs, or back-door replacements that destroy the industrial silhouette and hand balance of a Nikon FM2 or Leica M6.
3. **Adapting Vintage Lenses to Modern Mirrorless Bodies:** Great image quality, but replaces the optical viewfinder, brass advance lever, and mechanical shutter click with an EVF computer.

**ROLL's Wedge:** Keep the mechanical camera 100% untouched on the outside. Put the entire digital pipeline inside the `Ø25.4 mm` 135 canister envelope. Ship a focused, honest, screen-free RAW-first cartridge that feels like a Leica/Contax darkroom accessory rather than a hacked webcam kit.

---

## 2. Trust-First Indie Hardware Launch Playbook

Digital film concepts suffer from deep community skepticism after years of vaporware announcements (e.g., historical digital film startups that promised full-frame magic and never shipped). ROLL's launch strategy deliberately inverts typical crowdfunding hype:

### Stage 1: Open Engineering & Demand Validation (Phase 0 — complete)
- Published full mechanical tolerances (`MECHANICAL.md`), optical sync physics (`ELECTRONICS.md`), honest BOM math (`BOM.md`), and interactive 3D CAD explorer.
- Collecting non-binding waitlist signups **paired with users' primary 35mm camera models** so physical fixtures prioritize demand (historically Nikon FM2/F3, Canon AE-1, Olympus OM-1, Pentax K1000, Leica M6).
- **Zero money collected** during concept stage.

### Stage 2: Build-in-Public Benchtop Devlog (Current — Phase 1)
- **Test mule:** [filmrail](https://github.com/battlettt/filmrail) — open DIY digital film-plane build for a Pentax K1000 (cropped donor sensor on the rails, photodiode curtain timing, under-camera Pi/Pico box). Software and manuals are done; physical assembly and measured proofs are the Phase 1 work. filmrail is intentionally *not* a product cartridge: an external box is acceptable so we can iterate sync and focus without waiting for 135-envelope packaging.
- Phase 1 success criteria (publish raw, unretouched):
  1. Oscilloscope / photodiode traces of curtain open/close on the K1000 mule (then FM2 vertical titanium and AE-1 cloth as stretch bodies).
  2. Infinity-focus test chart shots through the real film-plane sled (`filmrail fit` + shim procedure) proving registration in glass, not renders.
  3. Unedited RAW / DNG sample downloads so skeptics can inspect dynamic range, corner shading, and dark-current noise themselves.
- Only after those proofs: freeze ROLL sled thickness and sync topology for EVT tooling.

### Stage 3: Analog Creator Field Beta (Phase 2 — EVT)
- Seed 20–25 EVT cartridges to respected, technically critical film photography YouTubers, camera repair technicians, and darkroom journalists (unpaid, unscripted reviews—let them try to break it on 10 different cameras).
- Iterate mechanical sled tolerances and firmware shutter profiles based on real field bugs before taking a single preorder dollar.

### Stage 4: Numbered Founders Pilot Batch (Phase 3 — 1,000 Units)
- Launch a capped **1,000-unit Founders Edition** direct pre-order (or transparent low-risk crowdfunding campaign) **only after EVT hardware is working and DVT tooling quotes are signed**.
- Target pricing: **$399 Founders Early / $449 Standard Retail** (covers `$178` unit BOM + `~$95k` NRE breakeven at `~480` units).

---

## 3. Distribution Channels & Unit Economics

- **Direct-to-Photographer (Primary — 80% of Pilot):** `roll` direct storefront preserves ~46% gross margin, funds firmware updates, and keeps direct warranty/calibration relationships with buyers.
- **Specialty Analog Camera Shops & Film Labs (Secondary — 20%):** Partner with flagship film stores (e.g., Kamerastore, B&H Analog, Brooklyn Film Camera, Bellamy/independent Leica/Nikon specialists) as physical demo counters where photographers can test-fit a ROLL demo sled inside their own camera in 30 seconds.

---

## 4. Certification & Risk Mitigation Checklist

- **FCC Part 15C / CE RED / ISED:** De-risked via pre-certified BLE 5.3 / Wi-Fi 6 SiP module (reduces compliance testing to unintentional radiator + modular antenna verification).
- **UN38.3 / IEC 62133:** Mandatory lithium cell transport safety testing prior to international air fulfillment (`2.89 Wh` cell falls comfortably below strict high-Wh aviation thresholds).
- **Right-to-Repair Commitment:** Axial Torx T3 clamshell allows end-user or service-center replacement of the `14430-HV` cell and velvet light-trap strip, extending hardware life past 5–10 years.
