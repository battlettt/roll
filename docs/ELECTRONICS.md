# ROLL — Electronics, Shutter Sync & Power Architecture

**Document Status:** Rev 0.4 — Concept Electrical Architecture  
**Key Design Goal:** `< 1.8 mW` standby power, `< 80 µs` optical shutter wake, 12-bit RAW DNG pipeline inside a `Ø25.2 mm` metal cylinder.

---

## 1. System Block Diagram

```text
+-------------------------------------------------------------------------+
|  OPTICAL SLED (1.85 mm thick)                                           |
|  +-----------------------------+   +---------------------------------+  |
|  | 24MP BSI APS-C CMOS Sensor  |   | 4x Perimeter Curtain-Edge       |  |
|  | (23.5 x 15.6 mm, 12/14-bit) |   | Fast Photodiodes + Comparator   |  |
|  +--------------+--------------+   +----------------+----------------+  |
|                 | 4-lane MIPI CSI-2                 | <20us Hardware IRQ|
+-----------------|-----------------------------------|-------------------+
                  | Kapton Rigid-Flex Bridge          |
+-----------------|-----------------------------------|-------------------+
|  CANISTER CORE  v                                   v                   |
|  +-------------------------------------------------------------------+  |
|  |  MAIN PCB STACK (6-Layer Rigid-Flex, 11.2 x 36.5 mm)              |  |
|  |                                                                   |  |
|  |  +-------------------+   +------------------+   +--------------+  |  |
|  |  | Ultra-Low-Power   |<->| 512MB LPDDR4     |   | Always-On    |  |  |
|  |  | ISP + ARM SoC     |   | Burst Frame Buf  |   | Cortex-M0+   |  |  |
|  |  +----+--------+-----+   +------------------+   | Sync MCU     |  |  |
|  |       |        |                                +--+--------+--+  |  |
|  |       |        v                                   |        |     |  |
|  |       |  +------------+                            |        |     |  |
|  |       |  | microSDXC  |  SDIO UHS-II               |        |     |  |
|  |       |  | Push-Push  |                            |        |     |  |
|  |       |  +------------+                            |        |     |  |
|  |       v                                            v        v     |  |
|  |  +--------------------+                     +----------+ +------+ |  |
|  |  | BLE 5.3 / Wi-Fi 6  |                     | Optical  | |PMIC +| |  |
|  |  | Pre-Cert SiP +     |                     | Spool    | |BMS   | |  |
|  |  | PEEK Ceramic Ant.  |                     | Encoder  | |14430 | |  |
|  |  +--------------------+                     +----------+ +------+ |  |
|  +-------------------------------------------------------------------+  |
+-------------------------------------------------------------------------+
```

---

## 2. Sensor & Imaging Pipeline

- **Rev 1 Target Sensor:** 24 MP back-illuminated APS-C CMOS (`23.5 × 15.6 mm`, `3.76 µm` pixel pitch, Sony IMX571-class optical performance / compatible thin-LGA die).
- **Interface:** 4-lane MIPI CSI-2 (`~1.5 Gbps/lane`) routed over controlled-impedance (`100 Ω` differential) polyimide flex ribbon (`~28 mm` total trace length from sled center to ISP connector).
- **RAW Processing:** To minimize heat and power, ROLL performs minimal on-cartridge compute:
  1. Receive 12-bit (or 14-bit slow-shutter) raw frame into 512 MB LPDDR4 buffer.
  2. Apply factory dark-frame & defect-pixel map, pack lossless-compressed DNG (`~18–26 MB/frame`), and embed lightweight `1200 px` preview JPEG + EXIF metadata (base ISO, camera profile, timestamp, optional BLE GPS tag).
  3. Stream to microSDXC UHS-II (`≥ 90 MB/s` sustained write, clearing a frame in `~250 ms`).
  4. Immediately power-gate sensor rails and ISP core.

---

## 3. Dual-Mode Shutter Synchronization (The Hardest Problem)

Mechanical 35mm cameras expose film using either a **focal-plane curtain shutter** (slit traveling across the gate in `~4–8 ms`) or a **central leaf shutter** (iris blades opening radially inside the lens). ROLL synchronizes with zero camera wiring via two complementary mechanisms:

### Mode A: Optical Curtain-Edge Photodiode Array (Primary — Zero Camera Mod)
1. **Arming:** When the photographer winds the film advance lever, the optical quadrature spool encoder detects `> 120°` rotation and signals the Always-On Sync MCU to transition from **Deep Sleep (`< 1.8 mW`)** to **Armed Pre-Bias (`~42 mW`)**. In Armed Pre-Bias, the CMOS sensor clocks are warmed and held in fast-start reset (`< 80 µs` exposure start).
2. **Curtain Detection:** Four high-speed silicon PIN photodiodes (wired to an ultra-low-power analog transimpedance amplifier + adaptive AC-coupled comparator) sit flush at the four corners of the sled bezel just outside the APS-C active window (`26.5 × 18.0 mm` ring).
3. **Trigger:** Even at low EV (EV 1–2 with f/2 glass), the dark-to-light step when the first curtain begins uncovering the gate generates a sharp rising edge (`dI/dt`), tripping the hardware comparator in `< 20 µs`.
4. **Exposure Metering:** Because the mechanical shutter physically meters light hitting the silicon, ROLL opens an electronic integration window slightly wider than the shutter curtain transit time (e.g., `12 ms` for fast speeds `1/125s–1/2000s`, or held open until the closing curtain cuts diode illumination for slow speeds `1/60s–4s`), letting the **mechanical shutter itself** control exposure and motion blur authentically.
5. **Post-Capture Sleep:** After the readout completes (`~280 ms` total active window), the system drops straight back to `< 1.8 mW` deep sleep until the next wind-lever stroke!

### Mode B: Clip-On Hot-Shoe / PC-Sync Micro-Beacon (Optional Accessory)
For pitch-black astrophotography/Bulb exposures (where incoming light is too faint for reliable optical edge detection), central leaf shutters, or studio X-sync strobes, a tiny `4 g` coin-cell hot-shoe trigger clips onto the camera's accessory shoe. When the camera's X-sync contact closes, the beacon emits an encrypted sub-millisecond 2.4 GHz pulse (or wired PC-sync micro-plug) to fire ROLL deterministically.

---

## 4. Power Tree & Battery Endurance Budget

- **Cell:** Custom `14430-HV` Li-Ion (`Ø14.0 × 40.0 mm`, nominal `3.85 V`, `750 mAh`, `2.89 Wh`).
- **Charging:** External USB-C magnetic pogo dock (`5 V / 1 A` CC-CV charge, 0–80% in `~35 min`, thermal NTC safety lockout outside `0–45 °C`).

| Operating State | Active Rails | Power Draw | Typical Duration | Energy per Frame |
| --- | --- | --- | --- | --- |
| Deep Sleep (idle in bag) | Sync MCU + RTC + BLE adv (2 s) | `1.5 mW` | Days | Negligible (~0.3% / day) |
| Armed Pre-Bias (after wind) | Sync MCU + Photodiode Amp + Sensor Standby | `42 mW` | `8 s` avg before shutter press (auto-timeouts at 60 s) | `0.34 J` |
| Exposure + Readout + DNG Write | Sensor + ISP + LPDDR4 + microSDXC | `1,650 mW` | `0.38 s` | `0.63 J` |
| BLE Status Ping | BLE 5.3 TX burst | `28 mW` | `0.1 s` | `0.003 J` |
| Wi-Fi 6 Batch Transfer (36 RAWs) | Wi-Fi 6 Direct + microSD read | `1,100 mW` | `28 s` (`~750 MB` @ `27 MB/s`) | `~0.85 J / frame` |

**Total Energy per Capture + Transfer:** `~1.82 J` (or `~0.97 J` when offloading via microSD reader).  
**Usable Battery Energy (`2.89 Wh × 85% PMIC eff.`):** `~8,840 J`.  
**Realistic Endurance Target:** **220–280 RAW frames per charge** (including Wi-Fi transfers & 15% safety reserve; `> 400` frames when pulling directly from microSD).

---

## 5. RF Engineering Inside an Aluminum Canister

An all-metal aluminum 135 canister inside a brass/aluminum SLR body acts as a Faraday cage at 2.4 GHz. ROLL mitigates RF attenuation through three deliberate design choices:
1. **Non-Metallic Dielectric Window:** The lower `1.4 mm` ring of the canister base is machined from RF-transparent glass-filled PEEK, positioned directly adjacent to the camera's bottom door seam / rewind-release button aperture.
2. **High-Efficiency Ceramic Chip Antenna:** Tuned specifically for metal-adjacent ground-plane detuning (`2.40–2.48 GHz` band).
3. **Transfer UX:** BLE control works reliably through the closed camera door at `1–2 m`; high-speed Wi-Fi 6 RAW batch transfer works either with the camera back cracked open or with ROLL resting on its magnetic desk dock (where line-of-sight RF gives full `~25–35 MB/s` throughput).
