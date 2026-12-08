# ROLL — Bill of Materials (BOM) & Unit Economics Model

**Document Status:** Rev 0.4 — Concept Cost Model (USD)  
**Scope:** Excludes NRE tooling, compliance certification, shipping, and retail channel margin (itemized separately in Section 3).

---

## 1. Subsystem BOM Across Production Tiers

| Subsystem | Representative Component / Spec | Proto (Qty 10) | Pilot (Qty 1,000) | Scale (Qty 5,000) | Cost Driver / Sourcing Note |
| --- | --- | ---: | ---: | ---: | --- |
| **1. CMOS Image Sensor** | 24 MP BSI APS-C CMOS (IMX571-class die in thin LGA/COB package + 0.5 mm AR glass) | $210.00 | $64.00 | $48.00 | Largest BOM item (~36% at 1k); requires distributor MOQ negotiation |
| **2. ISP + ARM SoC** | Low-power imaging ISP with 4-lane MIPI CSI-2 + SDIO UHS-II | $32.00 | $14.50 | $9.80 | Single-chip camera SoC (Ambarella / Allwinner / SigmaStar class) |
| **3. Memory & Flash** | 512 MB LPDDR4 + 64 MB QSPI NOR boot flash | $14.00 | $5.20 | $3.60 | Commodity mobile BOM |
| **4. Wireless SiP & RF** | Pre-certified BLE 5.3 + Wi-Fi 6 2.4 GHz module + ceramic antenna | $16.00 | $6.80 | $4.90 | Pre-certified modular FCC/CE cuts RF lab NRE significantly |
| **5. Rigid-Flex PCB** | 6-layer HDI matte-black rigid-flex (ENIG, 100 Ω diff CSI-2, RA copper) | $33.00 | $11.50 | $7.70 | Yield sensitive on flex bend radius; 2-panelized array at 1k |
| **6. CNC Shell & Sled** | Bead-blasted 6061-T6 split canister + CNC Mg-Ti 1.85 mm sled + velvet throat + brass hub | $140.00 | $32.00 | $18.00 | CNC at 1k; MIM/die-cast + finish CNC cuts cost sharply at 5k |
| **7. Battery & Power** | Custom 14430-HV 750 mAh cell + BMS + PMIC + 4 gold pogo pads + USB-C magnetic dock | $42.00 | $16.00 | $11.00 | Includes bundled magnetic charging dock in box |
| **8. Sync Optics & Media** | 4× high-speed PIN photodiodes, TIA/comparator, optical encoder wheel + IR pickup, push-push microSDXC bay, PEEK base ring | $38.00 | $12.00 | $8.00 | Standard SMD optoelectronics + Molex/Amphenol microSD cage |
| **9. SMT, Cal & Packaging** | Fine-pitch PCBA assembly, laser flatness shim (`±0.05 mm`), dark-frame cal, rigid darkroom box | $115.00 | $16.00 | $11.00 | Custom optical collimator calibration jig amortized in NRE |
| **TOTAL LANDED UNIT BOM** | | **$640.00** | **$178.00** | **$122.00** | |

---

## 2. Optional Accessories (Sold Separately or in Pro Kit)

| Accessory | Est. Pilot COGS (1k) | Target Retail | Purpose |
| --- | ---: | ---: | --- |
| Clip-on Hot-Shoe X-Sync Micro-Beacon | $9.50 | $39 | Leaf shutters, studio strobes, dark Bulb long exposures |
| M-Mount Sled Insertion Jig + Frame Mask Set | $3.20 | $19 | Precision seating for bottom-loading Leica M bodies |
| Spare Magnetic USB-C Charging Dock | $5.80 | $29 | Desk charging + high-speed Wi-Fi offload cradle |

---

## 3. Non-Recurring Engineering (NRE) & Tooling Estimate

Before shipping a 1,000-unit pilot batch, ROLL requires the following one-time engineering and compliance outlays:

| NRE Line Item | Estimated Budget (USD) | Notes |
| --- | ---: | --- |
| Phase 1 Benchtop Optical & Curtain-Sync Rig | $8,500 | Dev boards, 35mm test bodies, high-speed oscilloscope/photodiode fixtures |
| EVT / DVT Rigid-Flex PCB Spins (3 iterations) | $14,000 | Controlled-impedance rigid-flex prototypes + SMT setup |
| CNC Fixtures, Sled Flatness Jig & Collimator Rig | $16,500 | Automated `±0.05 mm` focus-plane QA test station |
| Injection Molds (PEEK RF ring, dock housing, sled tray) | $24,000 | Multi-cavity soft-steel pilot tooling |
| FCC Part 15C / CE RED / UKCA Certification | $18,000 | Reduced via pre-certified BLE/Wi-Fi SiP module |
| UN38.3 / IEC 62133 Battery Safety Certification | $14,000 | Required for air freight & international parcel shipping |
| **TOTAL ESTIMATED NRE** | **~$95,000** | |

---

## 4. Target Indie Hardware Retail Economics (1,000-Unit Pilot)

- **Target Direct-to-Photographer Retail Price:** `$399 – $449 USD`
- **Target Landed Unit BOM:** `$178`
- **Fulfillment, Payment Fees & Warranty Reserve (~12%):** `~$52`
- **Gross Contribution per Unit (at $429 avg):** `~$199` (~46% direct hardware margin)
- **NRE Breakeven Volume:** `~480 units` at direct-to-consumer indie launch pricing—making a transparent 1,000-unit Founders pilot financially viable without bloated VC burn or unrealistic $199 vaporware pricing.
