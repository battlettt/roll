# ROLL — Mechanical Envelope & Tolerance Architecture

**Document Status:** Rev 0.4 — Concept Mechanical Study  
**Reference Standard:** ISO 1007:2000 (135-size film magazine)  
**Parametric CAD:** See [`cad/roll-envelope.json`](../cad/roll-envelope.json) and [`cad/roll-cartridge.scad`](../cad/roll-cartridge.scad)

---

## 1. Envelope Comparison: Standard 135 Cassette vs ROLL

Mechanical 35mm camera supply chambers were machined to tight tolerances around ISO 1007 metal cassettes. ROLL treats the ISO 1007 outer boundary as a hard keep-out envelope.

| Feature | ISO 1007 Standard (135 Film) | ROLL Rev 0.4 Target | Margin / Notes |
| --- | --- | --- | --- |
| Canister Outer Diameter | `25.4 mm (+0.0 / -0.5 mm)` | `25.20 mm ± 0.08 mm` | `0.20 mm` radial clearance in tight chambers (Olympus OM-1, Leica M) |
| Canister Body Height (cap-to-cap) | `47.5 mm max` | `47.20 mm ± 0.10 mm` | Clears top/bottom supply chamber ribs |
| Spindle Protrusion (top hub) | `5.6 mm` above top cap (total `53.1 mm` max) | `5.40 mm` | Rewind fork crossbar matches ISO 1007 drive geometry |
| Light-Trap Throat Width | `~2.4 mm` protruding lip | `2.60 mm` chamfered exit | Guides Kapton CSI-2 flex ribbon with minimum `1.6 mm` bend radius |
| Film Strip Height | `35.00 mm ± 0.05 mm` | `34.80 mm ± 0.05 mm` | Seats effortlessly between top & bottom camera film guide rails |
| Film Gate Active Aperture | `36.0 × 24.0 mm` | Sled body `44.0 × 35.0 mm` | Overlaps inner guide rails by `4.0 mm` on left & right |
| Emulsion / Sled Thickness | `0.14 mm` polyester film base | `1.85 mm max` total sled stack | Clears factory sprung pressure plates (`2.05–2.45 mm` nominal stroke) |

---

## 2. The Flange Focal Distance Problem (`±0.05 mm` Target)

A 50mm f/1.4 lens focused at infinity has a depth of focus at the film plane of approximately `±0.04 mm` (for a `0.03 mm` circle of confusion). If a digital sensor sits even `0.15 mm` too far back, infinity focus is completely lost and rangefinder/split-prism focus calibration breaks across every lens.

### Why Rear-Door Conversions Struggle
Many DIY digital backs mount the sensor to the hinged rear door. Door hinges carry `0.20–0.50 mm` of play, foam light seals compress unevenly over time, and thermal expansion warps plastic doors.

### ROLL's Inner-Rail Registration Strategy
Every 35mm camera features two precision-milled **inner film guide rails** flanking the `36 × 24 mm` gate, and slightly raised **outer guide rails** (`~0.18–0.22 mm` taller) against which the camera's spring-loaded rear pressure plate rests.

ROLL's sensor sled uses a **stepped front registration shoulder**:
1. The front aluminum/magnesium-titanium bezel lands **directly on the camera's inner guide rails** (the exact datum plane where film emulsion sits).
2. The CMOS active silicon plane is recessed precisely `0.18 mm` behind the front bezel face (accounting for optical path length shift `Δz = t(1 - 1/n)` through the `0.50 mm` AR cover glass with `n = 1.52`, which shifts the effective optical focus plane forward by `0.171 mm`).
3. The camera's own sprung pressure plate presses gently on the carbon-reinforced rear ribs of the `1.85 mm` sled, preloading the front bezel flush against the inner rails with `~1.5–2.5 N` of uniform spring force—zero wobble, zero reliance on door-hinge accuracy.

### Z-Axis Optical Stack-Up Budget (`1.85 mm` Total)

```text
Lens Side (+Z)
  ├── 0.00 mm : Inner film guide rail datum plane
  ├── 0.02 mm : Matte black front baffle / rail shoulder contact
  ├── 0.50 mm : Ultra-thin AR-coated optical cover glass (n = 1.52, Δz = -0.17 mm)
  ├── 0.12 mm : Air gap + optical epoxy perimeter seal
  ├── 0.55 mm : Thinned COB / LGA BSI APS-C CMOS silicon die + substrate
  ├── 0.46 mm : CNC magnesium-titanium sled backbone + high-density flex routing
  └── 0.20 mm : Rear anti-scratch PEEK/carbon pressure-plate glide ribs
------------------------------------------------------------------------
Total mechanical stack = 1.85 mm  |  Effective optical plane error = ±0.045 mm (3σ target)
```

---

## 3. Internal Packaging Inside `Ø25.2 mm`

Cross-sectional area inside a `Ø25.2 mm` cylinder with `0.65 mm` CNC 6061-T6 wall thickness yields an internal bore of `Ø23.9 mm` (`448.6 mm²` cross-section × `42.0 mm` usable height between top sync turret and bottom microSD/dock cap):

- **Left Core (`~46%` area):** Cylindrical `14430-HV` Li-Ion cell (`Ø14.0 × 40.0 mm`, `750 mAh`, `2.89 Wh`) offset `-4.6 mm` along `-X` inside the bore, sleeved in `0.08 mm` polyimide tape with integrated BMS along its inner tangent.
- **Right Core (`~38%` area):** Dual-board 6-layer rigid-flex PCB stack (`11.2 × 36.5 × 2.8 mm` combined envelope) mounted on four M1.2 brass standoffs offset `+4.2 mm` along `+X`, facing the light-trap throat so the 4-lane MIPI CSI-2 flex ribbon enters with a clean, strain-relieved curve (`R ≥ 1.6 mm`).
- **Top Turret (`6.2 mm` height):** Machined brass rewind-fork engagement hub + `Ø18.4 mm` 48-slot optical quadrature encoder wheel + miniature dual-channel reflective IR opto-interrupter.
- **Bottom End-Cap (`6.2 mm` height):** Stainless push-push microSDXC slot (accessible when cartridge is removed), 4 recessed gold magnetic pogo pads, and a `1.4 mm` glass-filled PEEK dielectric ring housing the 2.4 GHz ceramic chip antenna.

---

## 4. Clamshell & Serviceability

Unlike crimped one-use metal film cans, ROLL uses a **two-piece axial CNC clamshell** (front and rear 6061-T6 anodized shells) joined by four recessed M1.2 Torx T3 micro-fasteners under the end caps. This enables:
- Optical calibration and sensor shimming during factory assembly
- Future battery cell replacement after 500+ charge cycles (anti-obsolescence design)
- Clean velvet light-trap replacement if worn after years of camera swaps

---

## 5. Thermal Dissipation Path

Inside a closed 35mm camera, airflow is near zero. ROLL manages heat mechanically and electrically:
1. **Low Duty Cycle:** Average power during typical street photography (1 frame every 15 seconds) is `< 45 mW`, producing negligible steady-state heat.
2. **Conductive Coupling:** A thin `0.25 mm` graphite thermal interface pad bridges the rear of the CMOS substrate to the magnesium-titanium sled, spreading burst heat into the camera's metal pressure plate and anodized canister shell (`14.2 g` aluminum thermal mass).
3. **Thermal Cutoff:** On-die NTC thermistor on the battery BMS and sensor die throttles burst rate if internal temperature exceeds `48 °C` (e.g., direct summer sunlight inside a black brass SLR).

---

## 6. Mechanical Risks & Phase 1 Validation Plan

- **Flex Fatigue:** The Kapton CSI-2 ribbon flexes slightly each time ROLL is inserted/removed. Target `≥ 5,000` insertion cycles using `12.5 µm` rolled-annealed (RA) copper and strain-relief clamping inside the velvet throat.
- **Pressure-Plate Force Variance:** Older SLRs vary between `1.2 N` and `3.8 N` plate tension. Phase 1 tests CNC aluminum dummy sleds (`1.80 mm`, `1.85 mm`, `1.95 mm`) with Fujifilm Prescale pressure film across 12 classic bodies to confirm zero binding when closing the rear door.
