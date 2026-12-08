// ============================================================================
// ROLL Digital Film Cartridge — Parametric Mechanical Envelope (Rev 0.4)
// Units: millimeters (ISO 1007:2000 reference envelope)
// Author: Marcel (battlettt/roll) — Concept Engineering Package
// ============================================================================

$fn = 72;

// Preview explode factor: 0.0 = assembled 135 cartridge, 1.0 = full exploded view
explode = 0.0; // [0.0:0.05:1.0]

// --- ISO 1007 Canister Parameters (mm) ---
canister_od      = 25.2;
canister_wall    = 0.65;
canister_id      = canister_od - 2 * canister_wall;
canister_h       = 47.2;
spindle_h        = 5.4;
spindle_od       = 11.2;

// --- Optical Sensor Plane Sled Parameters (mm) ---
sled_len         = 44.0;
sled_h           = 34.8;
sled_thick       = 1.85;
sensor_w         = 23.5;
sensor_h         = 15.6;
sled_offset_x    = canister_od / 2 + sled_len / 2 + 1.2;

// --- Internal Packaging Parameters (mm) ---
batt_d           = 14.0;
batt_h           = 40.0;
batt_offset_x    = -4.6;

pcb_w            = 11.2;
pcb_h            = 36.5;
pcb_t            = 2.8;
pcb_offset_x     = 4.2;

// ----------------------------------------------------------------------------
// SUB-01: 135 Anodized Canister Shell (with velvet light-trap exit slot)
// ----------------------------------------------------------------------------
module canister_shell() {
    color([0.14, 0.15, 0.18])
    translate([-8 * explode, 0, 0])
    difference() {
        union() {
            cylinder(h = canister_h, d = canister_od, center = true);
            // Light-trap throat protrusion along +X
            translate([canister_od / 2 + 0.6, 0, 0])
                cube([3.2, 4.6, 36.4], center = true);
        }
        // Hollow core
        cylinder(h = canister_h + 1, d = canister_id, center = true);
        // Light-trap exit slit for 1.85 mm sled + Kapton flex
        translate([canister_od / 2 + 0.8, 0, 0])
            cube([6.0, 2.3, 35.2], center = true);
    }
}

// ----------------------------------------------------------------------------
// SUB-02: 1.85 mm Optical Sensor Plane Sled (APS-C BSI CMOS + AR glass)
// ----------------------------------------------------------------------------
module sensor_sled() {
    translate([sled_offset_x + 18 * explode, 0, 0]) {
        // CNC Magnesium-Titanium carrier plate
        color([0.22, 0.24, 0.28])
        difference() {
            cube([sled_len, sled_thick, sled_h], center = true);
            // Recessed sensor pocket on front (+Y) face
            translate([1.0, sled_thick / 2 - 0.35, 0])
                cube([sensor_w + 2.4, 0.8, sensor_h + 2.4], center = true);
        }

        // APS-C 23.5 x 15.6 mm CMOS silicon die
        color([0.11, 0.24, 0.29])
        translate([1.0, sled_thick / 2 - 0.25, 0])
            cube([sensor_w, 0.45, sensor_h], center = true);

        // 4x Perimeter curtain-edge photodiode windows
        color([0.91, 0.45, 0.16])
        for (sx = [-13.5, 15.5], sz = [-9.0, 9.0]) {
            translate([sx, sled_thick / 2 - 0.1, sz])
                cube([1.4, 0.4, 2.4], center = true);
        }

        // Kapton CSI-2 flex ribbon bridge back toward canister
        color([0.85, 0.45, 0.14])
        translate([-sled_len / 2 - 4.5, 0, 0])
            cube([9.5, 0.25, 12.4], center = true);
    }
}

// ----------------------------------------------------------------------------
// SUB-03: Stacked 6-Layer Rigid-Flex ISP & Wireless PCB
// ----------------------------------------------------------------------------
module pcb_stack() {
    color([0.12, 0.18, 0.15])
    translate([pcb_offset_x + 6 * explode, 10 * explode, 0]) {
        cube([pcb_w, pcb_t, pcb_h], center = true);
        // RF EMI Shield Can
        color([0.65, 0.68, 0.72])
        translate([0, pcb_t / 2 + 0.8, -10.0])
            cube([6.4, 1.6, 8.2], center = true);
    }
}

// ----------------------------------------------------------------------------
// SUB-04: Integrated 14430-HV 750 mAh Li-Ion Power Cell
// ----------------------------------------------------------------------------
module battery_cell() {
    translate([batt_offset_x - 14 * explode, 2 * explode, 0]) {
        color([0.88, 0.44, 0.15])
            cylinder(h = batt_h, d = batt_d, center = true);
        color([0.78, 0.80, 0.82])
        translate([0, 0, batt_h / 2 + 0.6])
            cylinder(h = 1.2, d = 5.4, center = true);
    }
}

// ----------------------------------------------------------------------------
// SUB-05: MicroSDXC Bay, PEEK RF Window & Magnetic Dock Base
// ----------------------------------------------------------------------------
module microsd_base() {
    translate([0, 0, -canister_h / 2 - 15 * explode]) {
        // Anodized base cap
        color([0.18, 0.20, 0.24])
            cylinder(h = 2.8, d = canister_od - 0.4, center = true);
        // Glass-filled PEEK RF-transparent ring
        color([0.32, 0.28, 0.22])
        translate([0, 0, -2.0])
            cylinder(h = 1.4, d = canister_od - 2.6, center = true);
        // microSDXC card sliding out during explode
        color([0.91, 0.45, 0.16])
        translate([0, 0, -1.0 - 9.5 * explode])
            cube([11.0, 1.0, 15.0], center = true);
    }
}

// ----------------------------------------------------------------------------
// SUB-06: Top Shutter Sync Turret & Optical Quadrature Encoder Hub
// ----------------------------------------------------------------------------
module sync_hub() {
    translate([0, 0, canister_h / 2 + 16 * explode]) {
        // Upper cap
        color([0.18, 0.20, 0.24])
            cylinder(h = 2.4, d = canister_od - 0.4, center = true);
        // Optical encoder disk inside cap
        color([0.78, 0.63, 0.35])
        translate([0, 0, -2.4])
            cylinder(h = 0.6, d = 18.4, center = true);
        // Machined brass 135 rewind spindle turret
        color([0.78, 0.63, 0.35])
        translate([0, 0, spindle_h / 2 + 1.0])
            cylinder(h = spindle_h, d = spindle_od, center = true);
    }
}

// --- Full Assembly ---
canister_shell();
sensor_sled();
pcb_stack();
battery_cell();
microsd_base();
sync_hub();
