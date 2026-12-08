import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CARTRIDGE_PARTS } from './data.js';

const PART_MAP = new Map(CARTRIDGE_PARTS.map((p) => [p.id, p]));

function createCanisterTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Bead-blasted dark shutter steel base
  ctx.fillStyle = '#17191d';
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle brushed micro-grain
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 512;
    const v = 22 + Math.floor(Math.random() * 16);
    ctx.fillStyle = `rgba(${v},${v + 1},${v + 3},0.35)`;
    ctx.fillRect(x, y, 2, 1);
  }

  // Darkroom amber technical racing band
  ctx.fillStyle = '#e8742a';
  ctx.fillRect(0, 386, 1024, 34);
  ctx.fillStyle = '#0d0e11';
  ctx.fillRect(0, 420, 1024, 6);

  // Top precision hairline
  ctx.fillStyle = 'rgba(230,228,223,0.18)';
  ctx.fillRect(0, 42, 1024, 2);
  ctx.fillRect(0, 376, 1024, 1);

  // Left side: authentic 6x2 DX-code metallic contact matrix
  const dxStartX = 68;
  const dxStartY = 92;
  const cellW = 42;
  const cellH = 44;
  // Standard ISO 400 / 36-exp style conductive pattern
  const dxPattern = [
    [1, 1],
    [0, 1],
    [1, 0],
    [1, 1],
    [0, 0],
    [1, 0],
  ];
  ctx.font = '600 13px monospace';
  ctx.fillStyle = '#8b9099';
  ctx.fillText('DX-CODE · ISO 400', dxStartX, dxStartY - 14);
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 2; col++) {
      const x = dxStartX + col * (cellW + 6);
      const y = dxStartY + row * (cellH + 4);
      if (dxPattern[row][col]) {
        const grad = ctx.createLinearGradient(x, y, x + cellW, y + cellH);
        grad.addColorStop(0, '#d8d5ce');
        grad.addColorStop(0.5, '#a7a49d');
        grad.addColorStop(1, '#dedbd4');
        ctx.fillStyle = grad;
      } else {
        ctx.fillStyle = '#0c0d10';
      }
      ctx.fillRect(x, y, cellW, cellH);
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, cellW, cellH);
    }
  }

  // Front primary graphic: ROLL wordmark + film data
  const mainX = 290;
  ctx.fillStyle = '#efede8';
  ctx.font = '800 88px sans-serif';
  ctx.fillText('ROLL', mainX, 178);

  ctx.fillStyle = '#e8742a';
  ctx.font = '700 22px monospace';
  ctx.fillText('01 · DIGITAL 135 CARTRIDGE', mainX + 4, 218);

  ctx.fillStyle = '#a3a7af';
  ctx.font = '500 18px monospace';
  ctx.fillText('SENSOR   APS-C 24MP BSI CMOS', mainX + 4, 266);
  ctx.fillText('FORMAT   12-BIT RAW DNG · microSDXC', mainX + 4, 294);
  ctx.fillText('SYNC     OPTICAL CURTAIN + X-BEACON', mainX + 4, 322);
  ctx.fillText('ENV      Ø25.4 × 47.5mm · REV 0.4', mainX + 4, 350);

  // Amber stripe micro-label
  ctx.fillStyle = '#111215';
  ctx.font = '700 16px monospace';
  ctx.fillText('CONCEPT ENGINEERING MODEL   ///   NO EXTERNAL BRICK   ///   35MM MECHANICAL', 34, 409);

  // Rear calibration scale markings
  ctx.strokeStyle = 'rgba(230,228,223,0.3)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 18; i++) {
    const x = 760 + i * 12;
    const h = i % 5 === 0 ? 28 : 14;
    ctx.beginPath();
    ctx.moveTo(x, 120);
    ctx.lineTo(x, 120 + h);
    ctx.stroke();
  }
  ctx.fillStyle = '#7e838c';
  ctx.font = '500 14px monospace';
  ctx.fillText('FRAME REGISTRATION ±0.05mm', 760, 172);
  ctx.fillText('DESIGNED FOR 135 CAMERAS', 760, 198);
  ctx.fillText('3.85V · 750mAh · BLE 5.3 / WIFI 6', 760, 224);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createPcbTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Matte black-charcoal solder mask
  ctx.fillStyle = '#111615';
  ctx.fillRect(0, 0, 512, 1024);

  // Copper trace grid (subtle dark olive-gold)
  ctx.strokeStyle = '#334237';
  ctx.lineWidth = 3;
  for (let i = 0; i < 24; i++) {
    const x = 28 + i * 19;
    ctx.beginPath();
    ctx.moveTo(x, 20);
    ctx.lineTo(x, 400 + (i % 5) * 60);
    ctx.lineTo(x + 26, 440 + (i % 5) * 60);
    ctx.lineTo(x + 26, 980);
    ctx.stroke();
  }

  // Gold ENIG pads and test points
  ctx.fillStyle = '#d4af59';
  for (let r = 0; r < 14; r++) {
    ctx.beginPath();
    ctx.arc(32, 70 + r * 64, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(480, 70 + r * 64, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Silkscreen reference markings
  ctx.fillStyle = 'rgba(232,230,224,0.8)';
  ctx.font = '700 20px monospace';
  ctx.fillText('ROLL-MAIN-REV04', 60, 58);
  ctx.font = '500 15px monospace';
  ctx.fillStyle = 'rgba(232,230,224,0.6)';
  ctx.fillText('U1 · ISP + ARM-M55', 70, 290);
  ctx.fillText('U2 · LPDDR4 512MB', 70, 560);
  ctx.fillText('RF1 · BLE5.3 / WIFI6', 70, 815);
  ctx.fillText('J1 · MIPI CSI-2 4L', 290, 960);

  // Gold fiducials
  ctx.strokeStyle = '#d4af59';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 80, 416, 860);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createBatteryTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Darkroom amber technical polyimide sleeve
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, '#b94e14');
  grad.addColorStop(0.5, '#e06c24');
  grad.addColorStop(1, '#a94510');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Top & bottom dark insulation bands
  ctx.fillStyle = '#141518';
  ctx.fillRect(0, 0, 512, 54);
  ctx.fillRect(0, 458, 512, 54);

  // Crisp technical print
  ctx.fillStyle = '#121316';
  ctx.font = '800 34px sans-serif';
  ctx.fillText('ROLL POWER', 38, 134);
  ctx.font = '700 22px monospace';
  ctx.fillText('CELL 14430-HV LI-ION', 38, 174);
  ctx.fillRect(38, 192, 436, 3);

  ctx.font = '700 26px monospace';
  ctx.fillText('3.85V   750mAh   2.89Wh', 38, 240);

  ctx.font = '600 17px monospace';
  ctx.fillText('INTERNAL BMS · NTC THERMAL GUARD', 38, 286);
  ctx.fillText('TARGET: 220–280 RAW FRAMES / CHARGE', 38, 316);
  ctx.fillText('CHARGE ONLY VIA ROLL MAGNETIC DOCK', 38, 346);
  ctx.fillText('UN38.3 / IEC 62133 COMPLIANT TARGET', 38, 376);

  // Polarity marks
  ctx.fillStyle = '#efede8';
  ctx.font = '700 26px monospace';
  ctx.fillText('+   +   +   +   +   +   +   +', 24, 36);
  ctx.fillText('-   -   -   -   -   -   -   -', 24, 492);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createSensorDieTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');

  // Deep iridescent optical silicon gradient (dark teal-obsidian-amber AR reflection)
  const grad = ctx.createLinearGradient(0, 0, 512, 340);
  grad.addColorStop(0, '#0c1b22');
  grad.addColorStop(0.32, '#13313a');
  grad.addColorStop(0.55, '#19212a');
  grad.addColorStop(0.78, '#2d241b');
  grad.addColorStop(1, '#0e171e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 340);

  // Fine Bayer / microlens array subtle grid
  ctx.strokeStyle = 'rgba(130, 210, 220, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 24; x < 488; x += 8) {
    ctx.beginPath();
    ctx.moveTo(x, 24);
    ctx.lineTo(x, 316);
    ctx.stroke();
  }
  for (let y = 24; y < 316; y += 8) {
    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(488, y);
    ctx.stroke();
  }

  // Gold wire-bond border frame
  ctx.strokeStyle = 'rgba(205, 168, 92, 0.7)';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 320);

  // Micro bond-pad ticks
  ctx.fillStyle = '#cda85c';
  for (let x = 24; x <= 484; x += 14) {
    ctx.fillRect(x, 12, 5, 6);
    ctx.fillRect(x, 322, 5, 6);
  }
  for (let y = 24; y <= 312; y += 14) {
    ctx.fillRect(12, y, 6, 5);
    ctx.fillRect(494, y, 6, 5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createMicroSdTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1b1d22';
  ctx.fillRect(0, 0, 256, 320);

  // Amber top grip strip
  ctx.fillStyle = '#e8742a';
  ctx.fillRect(0, 0, 256, 72);

  ctx.fillStyle = '#111215';
  ctx.font = '800 32px sans-serif';
  ctx.fillText('ROLL', 24, 48);

  ctx.fillStyle = '#e6e4df';
  ctx.font = '700 40px monospace';
  ctx.fillText('256GB', 24, 152);

  ctx.fillStyle = '#9aa0a8';
  ctx.font = '600 22px monospace';
  ctx.fillText('microSDXC', 24, 196);
  ctx.fillText('UHS-II · V60', 24, 232);
  ctx.fillText('12-BIT DNG', 24, 268);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createEncoderTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const cx = 256;
  const cy = 256;

  ctx.fillStyle = '#141619';
  ctx.fillRect(0, 0, 512, 512);

  // Outer brass ring
  ctx.beginPath();
  ctx.arc(cx, cy, 240, 0, Math.PI * 2);
  ctx.strokeStyle = '#c5a059';
  ctx.lineWidth = 18;
  ctx.stroke();

  // 48 optical quadrature slits
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.fillStyle = i % 2 === 0 ? '#dcd9d0' : '#101215';
    ctx.fillRect(140, -4, 72, 8);
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(cx, cy, 118, 0, Math.PI * 2);
  ctx.strokeStyle = '#6c727c';
  ctx.lineWidth = 6;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function tagPartGroup(group, partId) {
  group.userData.partId = partId;
  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.userData.partId = partId;
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
}

export function createCartridgeViewer(container, callbacks = {}) {
  const width = container.clientWidth || 800;
  const height = container.clientHeight || 560;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    container.innerHTML =
      '<div class="viewer-fallback">WebGL is unavailable in this browser. Inspect the 6 subsystems using the ledger controls and engineering spec sheet.</div>';
    return {
      setExplode() {},
      setViewPreset() {},
      focusPart() {},
      zoomBy() {},
      resetView() {},
      destroy() {},
    };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Procedural studio reflection environment (zero external HDRI fetch)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.72;

  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
  const defaultCamPos = new THREE.Vector3(2.9, 1.95, 8.6);
  const defaultTarget = new THREE.Vector3(1.15, 0.05, 0.0);
  camera.position.copy(defaultCamPos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(defaultTarget);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.enablePan = false;
  // Disable wheel zoom so vertical page scrolling never gets trapped inside the 3D canvas
  controls.enableZoom = false;
  controls.minDistance = 4.2;
  controls.maxDistance = 14.5;
  controls.maxPolarAngle = Math.PI * 0.86;
  controls.minPolarAngle = Math.PI * 0.12;
  controls.rotateSpeed = 0.75;

  // Darkroom studio lighting rig
  const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.2);
  keyLight.position.set(6, 8, 7);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  // Darkroom safelight amber rim
  const amberRim = new THREE.PointLight(0xe8742a, 14, 20, 1.8);
  amberRim.position.set(-4.5, 2.5, -3.5);
  scene.add(amberRim);

  // Cool silver optical fill
  const silverFill = new THREE.DirectionalLight(0xb9c6d8, 0.9);
  silverFill.position.set(-5, -2, 5);
  scene.add(silverFill);

  const underBounce = new THREE.PointLight(0x526074, 3.2, 14, 2);
  underBounce.position.set(2.5, -4.2, 2.5);
  scene.add(underBounce);

  // Optical bench reference calibration grid under the cartridge
  const benchGroup = new THREE.Group();
  benchGroup.position.set(1.1, -3.35, 0);

  const ringMat = new THREE.LineBasicMaterial({
    color: 0xe6e4df,
    transparent: true,
    opacity: 0.09,
  });
  [2.2, 3.6, 5.1].forEach((r) => {
    const pts = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    benchGroup.add(new THREE.Line(geo, ringMat));
  });

  // Crosshair axis hairlines
  const axisMat = new THREE.LineBasicMaterial({
    color: 0xe8742a,
    transparent: true,
    opacity: 0.16,
  });
  const xLine = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-5.8, 0, 0),
    new THREE.Vector3(5.8, 0, 0),
  ]);
  const zLine = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, -4.2),
    new THREE.Vector3(0, 0, 4.2),
  ]);
  benchGroup.add(new THREE.Line(xLine, axisMat));
  benchGroup.add(new THREE.Line(zLine, axisMat));
  scene.add(benchGroup);

  // Root assembly centered neatly for framing
  const root = new THREE.Group();
  root.position.set(-0.35, 0.05, 0);
  scene.add(root);

  // Shared PBR Materials
  const canisterTex = createCanisterTexture();
  const pcbTex = createPcbTexture();
  const batteryTex = createBatteryTexture();
  const sensorTex = createSensorDieTexture();
  const microSdTex = createMicroSdTexture();
  const encoderTex = createEncoderTexture();

  const matShellOuter = new THREE.MeshStandardMaterial({
    map: canisterTex,
    roughness: 0.42,
    metalness: 0.58,
  });
  const matShellInner = new THREE.MeshStandardMaterial({
    color: 0x0e1013,
    roughness: 0.75,
    metalness: 0.3,
    side: THREE.BackSide,
  });
  const matAnodizedTrim = new THREE.MeshStandardMaterial({
    color: 0x262930,
    roughness: 0.32,
    metalness: 0.85,
  });
  const matVelvet = new THREE.MeshStandardMaterial({
    color: 0x09090b,
    roughness: 0.96,
    metalness: 0.04,
  });
  const matBrass = new THREE.MeshStandardMaterial({
    color: 0xc8a45c,
    roughness: 0.28,
    metalness: 0.92,
  });
  const matTitanium = new THREE.MeshStandardMaterial({
    color: 0x2c3037,
    roughness: 0.34,
    metalness: 0.78,
  });
  const matSteel = new THREE.MeshStandardMaterial({
    color: 0x9aa0a8,
    roughness: 0.24,
    metalness: 0.92,
  });
  const matKapton = new THREE.MeshStandardMaterial({
    color: 0xd97324,
    roughness: 0.36,
    metalness: 0.45,
    side: THREE.DoubleSide,
  });
  const matPeek = new THREE.MeshStandardMaterial({
    color: 0x3b352c,
    roughness: 0.58,
    metalness: 0.1,
  });
  const matCeramicDark = new THREE.MeshStandardMaterial({
    color: 0x131518,
    roughness: 0.48,
    metalness: 0.2,
  });
  const matAmberGlow = new THREE.MeshStandardMaterial({
    color: 0xff8a3d,
    emissive: new THREE.Color(0xe8742a),
    emissiveIntensity: 1.4,
    roughness: 0.2,
    metalness: 0.1,
  });

  // =========================================================================
  // SUB-01: 135 Anodized Canister Shell (Split Front + Rear Clamshell)
  // =========================================================================
  const shellGroup = new THREE.Group();
  const shellFront = new THREE.Group();
  const shellRear = new THREE.Group();

  const canisterR = 1.27;
  const canisterH = 4.66;

  // Front half-cylinder shell (covers front face with DX-code & ROLL print)
  const frontArcGeo = new THREE.CylinderGeometry(
    canisterR,
    canisterR,
    canisterH,
    48,
    1,
    true,
    -Math.PI * 0.44,
    Math.PI * 0.94
  );
  const frontOuter = new THREE.Mesh(frontArcGeo, matShellOuter.clone());
  const frontInner = new THREE.Mesh(
    new THREE.CylinderGeometry(
      canisterR - 0.06,
      canisterR - 0.06,
      canisterH,
      40,
      1,
      true,
      -Math.PI * 0.44,
      Math.PI * 0.94
    ),
    matShellInner.clone()
  );
  // Front top & bottom beveled lip arcs
  const frontLipTop = new THREE.Mesh(
    new THREE.TorusGeometry(canisterR - 0.02, 0.055, 14, 36, Math.PI * 0.94),
    matAnodizedTrim.clone()
  );
  frontLipTop.rotation.x = Math.PI / 2;
  frontLipTop.rotation.z = -Math.PI * 0.06;
  frontLipTop.position.y = canisterH / 2;

  const frontLipBot = frontLipTop.clone();
  frontLipBot.position.y = -canisterH / 2;

  // Velvet light-trap exit throat lip protruding slightly along +X
  const throatUpper = new THREE.Mesh(new THREE.BoxGeometry(0.46, 3.66, 0.14), matAnodizedTrim.clone());
  throatUpper.position.set(canisterR + 0.12, 0, 0.22);
  const velvetUpper = new THREE.Mesh(new THREE.BoxGeometry(0.38, 3.56, 0.05), matVelvet.clone());
  velvetUpper.position.set(canisterR + 0.15, 0, 0.14);

  shellFront.add(frontOuter, frontInner, frontLipTop, frontLipBot, throatUpper, velvetUpper);

  // Rear half-cylinder shell
  const rearArcGeo = new THREE.CylinderGeometry(
    canisterR,
    canisterR,
    canisterH,
    48,
    1,
    true,
    Math.PI * 0.56,
    Math.PI * 0.94
  );
  const rearOuter = new THREE.Mesh(rearArcGeo, matShellOuter.clone());
  const rearInner = new THREE.Mesh(
    new THREE.CylinderGeometry(
      canisterR - 0.06,
      canisterR - 0.06,
      canisterH,
      40,
      1,
      true,
      Math.PI * 0.56,
      Math.PI * 0.94
    ),
    matShellInner.clone()
  );

  const throatLower = new THREE.Mesh(new THREE.BoxGeometry(0.46, 3.66, 0.14), matAnodizedTrim.clone());
  throatLower.position.set(canisterR + 0.12, 0, -0.22);
  const velvetLower = new THREE.Mesh(new THREE.BoxGeometry(0.38, 3.56, 0.05), matVelvet.clone());
  velvetLower.position.set(canisterR + 0.15, 0, -0.14);

  const rearLipTop = new THREE.Mesh(
    new THREE.TorusGeometry(canisterR - 0.02, 0.055, 14, 36, Math.PI * 0.94),
    matAnodizedTrim.clone()
  );
  rearLipTop.rotation.x = Math.PI / 2;
  rearLipTop.rotation.z = Math.PI * 0.94;
  rearLipTop.position.y = canisterH / 2;

  const rearLipBot = rearLipTop.clone();
  rearLipBot.position.y = -canisterH / 2;

  shellRear.add(rearOuter, rearInner, throatLower, velvetLower, rearLipTop, rearLipBot);
  shellGroup.add(shellFront, shellRear);
  tagPartGroup(shellGroup, 'shell');
  root.add(shellGroup);

  // =========================================================================
  // SUB-02: Optical Sensor Plane Sled (1.85 mm Mg-Ti carrier + APS-C CMOS)
  // =========================================================================
  const sensorGroup = new THREE.Group();

  // Main CNC sled chassis (4.35 x 3.50 x 0.185) extending from canister throat along +X
  const sledCenterX = 3.52;
  const sledChassis = new THREE.Mesh(
    new THREE.BoxGeometry(4.26, 3.48, 0.16),
    matTitanium.clone()
  );
  sledChassis.position.set(sledCenterX, 0, 0);
  sensorGroup.add(sledChassis);

  // Precision stepped film-rail registration lips (top & bottom edges, 35mm height)
  const railGeo = new THREE.BoxGeometry(4.26, 0.24, 0.22);
  const topRail = new THREE.Mesh(railGeo, matAnodizedTrim.clone());
  topRail.position.set(sledCenterX, 1.62, 0.02);
  const botRail = new THREE.Mesh(railGeo, matAnodizedTrim.clone());
  botRail.position.set(sledCenterX, -1.62, 0.02);
  sensorGroup.add(topRail, botRail);

  // Subtle 35mm sprocket-style alignment relief slots along top & bottom margins
  const slotGeo = new THREE.BoxGeometry(0.19, 0.11, 0.25);
  const slotMat = matCeramicDark.clone();
  for (let i = 0; i < 8; i++) {
    const sx = sledCenterX - 1.72 + i * 0.49;
    const tSlot = new THREE.Mesh(slotGeo, slotMat);
    tSlot.position.set(sx, 1.44, 0.01);
    const bSlot = new THREE.Mesh(slotGeo, slotMat);
    bSlot.position.set(sx, -1.44, 0.01);
    sensorGroup.add(tSlot, bSlot);
  }

  // Dark ceramic LGA sensor carrier bezel
  const sensorBezel = new THREE.Mesh(
    new THREE.BoxGeometry(2.78, 1.98, 0.12),
    matCeramicDark.clone()
  );
  sensorBezel.position.set(sledCenterX + 0.1, 0, 0.08);
  sensorGroup.add(sensorBezel);

  // APS-C 23.5 x 15.6 mm BSI CMOS Silicon Die
  const sensorDieMat = new THREE.MeshPhysicalMaterial({
    map: sensorTex,
    roughness: 0.1,
    metalness: 0.35,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    reflectivity: 1.0,
    iridescence: 0.85,
    iridescenceIOR: 1.48,
    iridescenceThicknessRange: [180, 480],
  });
  const sensorDie = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.56, 0.04), sensorDieMat);
  sensorDie.position.set(sledCenterX + 0.1, 0, 0.145);
  sensorGroup.add(sensorDie);

  // Ultra-thin AR cover glass with crisp specular highlight
  const coverGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdff5ff,
    transparent: true,
    opacity: 0.16,
    roughness: 0.04,
    metalness: 0.05,
    clearcoat: 1.0,
    reflectivity: 1.0,
  });
  const coverGlass = new THREE.Mesh(new THREE.BoxGeometry(2.58, 1.78, 0.025), coverGlassMat);
  coverGlass.position.set(sledCenterX + 0.1, 0, 0.175);
  sensorGroup.add(coverGlass);

  // 4 Curtain-edge high-speed photodiode windows around the APS-C perimeter
  const diodeGeo = new THREE.BoxGeometry(0.14, 0.24, 0.06);
  const diodeMat = new THREE.MeshStandardMaterial({
    color: 0xe8742a,
    emissive: new THREE.Color(0x6e2b05),
    emissiveIntensity: 0.8,
    roughness: 0.18,
    metalness: 0.6,
  });
  [
    [sledCenterX - 1.38, 0.88],
    [sledCenterX - 1.38, -0.88],
    [sledCenterX + 1.58, 0.88],
    [sledCenterX + 1.58, -0.88],
  ].forEach(([dx, dy]) => {
    const diode = new THREE.Mesh(diodeGeo, diodeMat);
    diode.position.set(dx, dy, 0.1);
    sensorGroup.add(diode);
  });

  // Back-side carbon/titanium stiffener ribs (visible when orbiting behind the sled)
  for (let r = -1; r <= 1; r++) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.12, 0.05), matAnodizedTrim.clone());
    rib.position.set(sledCenterX, r * 0.72, -0.09);
    sensorGroup.add(rib);
  }

  // Kapton FPC 4-lane MIPI CSI-2 flex ribbon bridging sled into the canister throat
  const flexCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(sledCenterX - 2.08, 0, 0.01),
    new THREE.Vector3(1.18, 0, 0.03),
    new THREE.Vector3(0.75, 0, 0.22),
    new THREE.Vector3(0.45, 0, 0.36),
  ]);
  const flexPoints = flexCurve.getPoints(20);
  const flexRibbonShape = new THREE.BufferGeometry();
  const ribbonHalfW = 0.62;
  const positions = [];
  const indices = [];
  flexPoints.forEach((pt, idx) => {
    positions.push(pt.x, pt.y - ribbonHalfW, pt.z);
    positions.push(pt.x, pt.y + ribbonHalfW, pt.z);
    if (idx < flexPoints.length - 1) {
      const a = idx * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  });
  flexRibbonShape.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  flexRibbonShape.setIndex(indices);
  flexRibbonShape.computeVertexNormals();
  const flexRibbon = new THREE.Mesh(flexRibbonShape, matKapton.clone());
  sensorGroup.add(flexRibbon);

  // Brass leader-tab tip at +X end for smooth film gate seating
  const tipTab = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.5, 0.12), matBrass.clone());
  tipTab.position.set(sledCenterX + 2.22, 0, 0);
  sensorGroup.add(tipTab);

  tagPartGroup(sensorGroup, 'sensor');
  root.add(sensorGroup);

  // =========================================================================
  // SUB-03: Stacked ISP & Wireless Logic PCB (inside right/front canister core)
  // =========================================================================
  const pcbGroup = new THREE.Group();
  const pcbMat = new THREE.MeshStandardMaterial({
    map: pcbTex,
    roughness: 0.45,
    metalness: 0.28,
  });
  const pcbBoard1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 3.65, 0.1), pcbMat);
  pcbBoard1.position.set(0.42, 0.0, 0.26);
  pcbGroup.add(pcbBoard1);

  const pcbBoard2 = new THREE.Mesh(new THREE.BoxGeometry(0.86, 3.35, 0.09), pcbMat.clone());
  pcbBoard2.position.set(0.38, -0.02, -0.14);
  pcbGroup.add(pcbBoard2);

  // Brass board-to-board standoffs
  const standoffGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.36, 12);
  [
    [0.08, 1.48],
    [0.72, 1.48],
    [0.08, -1.48],
    [0.72, -1.48],
  ].forEach(([sx, sy]) => {
    const st = new THREE.Mesh(standoffGeo, matBrass.clone());
    st.rotation.x = Math.PI / 2;
    st.position.set(sx, sy, 0.06);
    pcbGroup.add(st);
  });

  // Main ISP + ARM BGA SoC
  const ispChip = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.62, 0.12), matCeramicDark.clone());
  ispChip.position.set(0.42, 0.72, 0.36);
  pcbGroup.add(ispChip);

  // LPDDR4 RAM package
  const ramChip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.09), matCeramicDark.clone());
  ramChip.position.set(0.42, -0.1, 0.35);
  pcbGroup.add(ramChip);

  // Brushed stainless RF EMI Shield Can (BLE 5.3 + Wi-Fi 6)
  const rfShield = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.78, 0.16), matSteel.clone());
  rfShield.position.set(0.42, -1.04, 0.38);
  pcbGroup.add(rfShield);

  // Gold CSI-2 flex mezzanine connector
  const csiConn = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.96, 0.11), matBrass.clone());
  csiConn.position.set(0.82, 0.0, 0.34);
  pcbGroup.add(csiConn);

  tagPartGroup(pcbGroup, 'pcb');
  root.add(pcbGroup);

  // =========================================================================
  // SUB-04: Integrated 14430-HV Li-Ion Power Cell (left half of canister core)
  // =========================================================================
  const batteryGroup = new THREE.Group();
  const battMat = new THREE.MeshStandardMaterial({
    map: batteryTex,
    roughness: 0.34,
    metalness: 0.25,
  });
  const battCell = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 3.68, 36), battMat);
  battCell.position.set(-0.46, -0.02, 0.0);
  battCell.rotation.y = Math.PI * 0.28;
  batteryGroup.add(battCell);

  // Positive button terminal + negative nickel base
  const posCap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.12, 24), matSteel.clone());
  posCap.position.set(-0.46, 1.88, 0.0);
  const negCap = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.06, 28), matSteel.clone());
  negCap.position.set(-0.46, -1.88, 0.0);
  // Spot-welded nickel BMS tab along cell spine
  const bmsStrip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.4, 0.05), matSteel.clone());
  bmsStrip.position.set(0.11, -0.02, 0.0);
  batteryGroup.add(posCap, negCap, bmsStrip);

  tagPartGroup(batteryGroup, 'battery');
  root.add(batteryGroup);

  // =========================================================================
  // SUB-05: MicroSDXC Bay & Magnetic Dock Base (lower canister end-cap)
  // =========================================================================
  const microsdGroup = new THREE.Group();
  const basePlate = new THREE.Mesh(
    new THREE.CylinderGeometry(canisterR - 0.02, canisterR - 0.06, 0.28, 44),
    matAnodizedTrim.clone()
  );
  basePlate.position.set(0, -canisterH / 2 - 0.06, 0);
  microsdGroup.add(basePlate);

  // PEEK RF-transparent dielectric window ring for 2.4 GHz BLE/Wi-Fi escape
  const peekRing = new THREE.Mesh(
    new THREE.CylinderGeometry(canisterR - 0.16, canisterR - 0.16, 0.14, 40),
    matPeek.clone()
  );
  peekRing.position.set(0, -canisterH / 2 - 0.2, 0);
  microsdGroup.add(peekRing);

  // 4 Gold recessed magnetic pogo charging pads
  const padGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.05, 16);
  for (let i = 0; i < 4; i++) {
    const a = -0.75 + i * 0.5;
    const pad = new THREE.Mesh(padGeo, matBrass.clone());
    pad.position.set(Math.cos(a) * 0.72, -canisterH / 2 - 0.27, Math.sin(a) * 0.72);
    microsdGroup.add(pad);
  }

  // Stainless push-push microSD cage
  const sdCage = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.62, 0.2), matSteel.clone());
  sdCage.position.set(0.05, -canisterH / 2 + 0.34, 0.0);
  microsdGroup.add(sdCage);

  // Removable microSDXC card (slides out during explode!)
  const sdCardMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.74, 0.96, 0.075),
    new THREE.MeshStandardMaterial({
      map: microSdTex,
      roughness: 0.42,
      metalness: 0.12,
    })
  );
  sdCardMesh.position.set(0.05, -canisterH / 2 - 0.02, 0.0);
  microsdGroup.add(sdCardMesh);

  tagPartGroup(microsdGroup, 'microsd');
  root.add(microsdGroup);

  // =========================================================================
  // SUB-06: Shutter Sync & Sprocket Drive Hub (top spindle turret + encoder)
  // =========================================================================
  const syncGroup = new THREE.Group();

  // Upper machined canister cap
  const topCap = new THREE.Mesh(
    new THREE.CylinderGeometry(canisterR - 0.04, canisterR - 0.02, 0.24, 44),
    matAnodizedTrim.clone()
  );
  topCap.position.set(0, canisterH / 2 + 0.04, 0);
  syncGroup.add(topCap);

  // Optical quadrature encoder disk seated right beneath top cap (revealed on explode!)
  const encoderDisk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.92, 0.06, 40),
    new THREE.MeshStandardMaterial({
      map: encoderTex,
      roughness: 0.3,
      metalness: 0.72,
    })
  );
  encoderDisk.position.set(0, canisterH / 2 - 0.24, 0);
  syncGroup.add(encoderDisk);

  // Protruding 135 rewind spindle turret (machined brass + gunmetal collar)
  const spindleBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.64, 0.34, 32),
    matAnodizedTrim.clone()
  );
  spindleBase.position.set(0, canisterH / 2 + 0.3, 0);

  const brassTurret = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.46, 0.44, 32),
    matBrass.clone()
  );
  brassTurret.position.set(0, canisterH / 2 + 0.62, 0);

  // Inner dark spindle bore + rewind fork crossbar
  const spindleBore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.14, 24),
    matCeramicDark.clone()
  );
  spindleBore.position.set(0, canisterH / 2 + 0.8, 0);

  const forkBar = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.1), matSteel.clone());
  forkBar.position.set(0, canisterH / 2 + 0.78, 0);

  // Warm darkroom-amber status diffuser ring
  const ledRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.58, 0.032, 12, 40),
    matAmberGlow
  );
  ledRing.rotation.x = Math.PI / 2;
  ledRing.position.set(0, canisterH / 2 + 0.18, 0);

  syncGroup.add(spindleBase, brassTurret, spindleBore, forkBar, ledRing);
  tagPartGroup(syncGroup, 'sync');
  root.add(syncGroup);

  const partGroups = {
    shell: shellGroup,
    sensor: sensorGroup,
    pcb: pcbGroup,
    battery: batteryGroup,
    microsd: microsdGroup,
    sync: syncGroup,
  };

  // State for smooth damped choreography
  let targetExplode = 0.0;
  let currentExplode = 0.0;
  let hoveredPart = null;
  let selectedPart = null;
  let cameraTween = null;
  let isUserDragging = false;
  let animFrameId = null;

  // Store original emissive colors per mesh so hover/selection highlights are reversible
  const meshMeta = new Map();
  Object.entries(partGroups).forEach(([partId, grp]) => {
    grp.traverse((obj) => {
      if (obj.isMesh && obj.material && 'emissive' in obj.material && obj !== ledRing) {
        meshMeta.set(obj, {
          partId,
          baseEmissive: obj.material.emissive.clone(),
          baseIntensity: obj.material.emissiveIntensity ?? 0,
        });
      }
    });
  });

  // Floating hover tag inside container
  const hoverPill = document.createElement('div');
  hoverPill.className = 'viewer-hover-tag';
  hoverPill.setAttribute('aria-hidden', 'true');
  container.appendChild(hoverPill);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-9, -9);
  let pointerDownPos = { x: 0, y: 0 };

  function updatePointer(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    hoverPill.style.left = `${e.clientX - rect.left + 14}px`;
    hoverPill.style.top = `${e.clientY - rect.top - 14}px`;
  }

  function pickPart() {
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    for (const hit of hits) {
      if (hit.object.userData && hit.object.userData.partId) {
        return hit.object.userData.partId;
      }
    }
    return null;
  }

  function onPointerMove(e) {
    updatePointer(e);
    if (isUserDragging) {
      hoverPill.classList.remove('visible');
      return;
    }
    const partId = pickPart();
    if (partId !== hoveredPart) {
      hoveredPart = partId;
      renderer.domElement.style.cursor = partId ? 'pointer' : 'grab';
      if (partId) {
        const info = PART_MAP.get(partId);
        hoverPill.textContent = `${info.code} · ${info.shortName}`;
        hoverPill.classList.add('visible');
      } else {
        hoverPill.classList.remove('visible');
      }
      if (callbacks.onHoverPart) callbacks.onHoverPart(partId);
    }
  }

  function onPointerDown(e) {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    cameraTween = null;
  }

  function onPointerUp(e) {
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (dist < 6) {
      updatePointer(e);
      const partId = pickPart();
      if (partId) {
        focusPart(partId);
      } else if (selectedPart) {
        focusPart(null);
      }
    }
  }

  function onPointerLeave() {
    hoveredPart = null;
    hoverPill.classList.remove('visible');
    renderer.domElement.style.cursor = 'grab';
    if (callbacks.onHoverPart) callbacks.onHoverPart(null);
  }

  controls.addEventListener('start', () => {
    isUserDragging = true;
    cameraTween = null;
    renderer.domElement.style.cursor = 'grabbing';
  });
  controls.addEventListener('end', () => {
    isUserDragging = false;
    renderer.domElement.style.cursor = hoveredPart ? 'pointer' : 'grab';
  });

  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointerup', onPointerUp);
  renderer.domElement.addEventListener('pointerleave', onPointerLeave);

  function tweenCamera(posVec, targetVec) {
    cameraTween = {
      startPos: camera.position.clone(),
      endPos: posVec.clone(),
      startTarget: controls.target.clone(),
      endTarget: targetVec.clone(),
      progress: 0,
    };
  }

  function setExplode(t) {
    targetExplode = Math.max(0, Math.min(1, t));
  }

  function focusPart(partId) {
    selectedPart = partId;
    if (partId && PART_MAP.has(partId)) {
      const part = PART_MAP.get(partId);
      // Ensure cartridge is at least partially exploded when inspecting internal sub-assemblies
      if (['pcb', 'battery', 'microsd', 'sync'].includes(partId) && targetExplode < 0.72) {
        targetExplode = 0.85;
        if (callbacks.onExplodeChange) callbacks.onExplodeChange(targetExplode);
      }
      tweenCamera(
        new THREE.Vector3(...part.cameraFocus.pos),
        new THREE.Vector3(...part.cameraFocus.target)
      );
    }
    if (callbacks.onSelectPart) callbacks.onSelectPart(partId);
  }

  function setViewPreset(preset) {
    selectedPart = null;
    if (callbacks.onSelectPart) callbacks.onSelectPart(null);

    if (preset === 'assembled') {
      targetExplode = 0.0;
      tweenCamera(new THREE.Vector3(2.9, 1.95, 8.6), new THREE.Vector3(1.15, 0.05, 0.0));
    } else if (preset === 'exploded') {
      targetExplode = 1.0;
      tweenCamera(new THREE.Vector3(2.4, 2.55, 10.6), new THREE.Vector3(1.25, 0.0, 0.0));
    } else if (preset === 'sensor') {
      targetExplode = 0.35;
      tweenCamera(new THREE.Vector3(4.1, 0.65, 5.2), new THREE.Vector3(2.9, 0.0, 0.1));
    } else if (preset === 'top') {
      targetExplode = 0.85;
      tweenCamera(new THREE.Vector3(1.2, 8.4, 4.4), new THREE.Vector3(1.1, 0.0, 0.0));
    }
    if (callbacks.onExplodeChange) callbacks.onExplodeChange(targetExplode);
  }

  function zoomBy(delta) {
    const offset = camera.position.clone().sub(controls.target);
    const nextLen = THREE.MathUtils.clamp(offset.length() + delta, 4.2, 14.5);
    offset.setLength(nextLen);
    camera.position.copy(controls.target).add(offset);
  }

  function resetView() {
    setViewPreset('assembled');
  }

  function applyExplodeTransforms(e) {
    // Smooth S-curve easing for mechanical precision feel
    const s = e * e * (3 - 2 * e);

    // SUB-01: Front and rear canister clamshells separate gracefully
    shellFront.position.set(-0.55 * s, 0.45 * s, 1.45 * s);
    shellFront.rotation.y = -0.18 * s;
    shellRear.position.set(-0.75 * s, -0.22 * s, -1.65 * s);
    shellRear.rotation.y = 0.14 * s;

    // SUB-02: Optical Sensor Sled glides outward along +X
    sensorGroup.position.set(1.75 * s, 0, 0.25 * s);

    // SUB-03: PCB Stack slides forward-right out of the canister core
    pcbGroup.position.set(0.52 * s, 0.08 * s, 0.92 * s);

    // SUB-04: Integrated Battery Cell slides out to the left
    batteryGroup.position.set(-1.35 * s, 0.06 * s, 0.22 * s);

    // SUB-05: MicroSD Bay drops down; microSD card slides out of its slot!
    microsdGroup.position.set(0, -1.45 * s, 0.08 * s);
    sdCardMesh.position.y = -canisterH / 2 - 0.02 - 0.92 * s;

    // SUB-06: Shutter Sync & Sprocket Drive Hub lifts vertically along the spindle axis
    syncGroup.position.set(0, 1.55 * s, 0);
    encoderDisk.rotation.y = s * Math.PI * 1.4;
  }

  const clock = new THREE.Clock();
  const hoverColor = new THREE.Color(0xe8742a);
  const selectColor = new THREE.Color(0xff8a3d);

  function animate() {
    animFrameId = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();

    // Smoothly interpolate explode state
    currentExplode = THREE.MathUtils.lerp(currentExplode, targetExplode, 1 - Math.exp(-7.5 * dt));
    applyExplodeTransforms(currentExplode);

    // Subtle mechanical floating motion
    root.position.y = 0.05 + Math.sin(elapsed * 1.15) * 0.045;

    // Pulsing darkroom-amber status LED on sync turret
    matAmberGlow.emissiveIntensity = 1.0 + Math.sin(elapsed * 2.6) * 0.65;

    // Camera tweening when focusing a part or preset
    if (cameraTween) {
      cameraTween.progress = Math.min(1, cameraTween.progress + dt * 2.2);
      const t = 1 - Math.pow(1 - cameraTween.progress, 3);
      camera.position.lerpVectors(cameraTween.startPos, cameraTween.endPos, t);
      controls.target.lerpVectors(cameraTween.startTarget, cameraTween.endTarget, t);
      if (cameraTween.progress >= 1) {
        cameraTween = null;
      }
    }

    // Emissive hover & selection rim highlight
    meshMeta.forEach((meta, mesh) => {
      const isSelected = selectedPart === meta.partId;
      const isHovered = hoveredPart === meta.partId;
      const targetColor = isSelected ? selectColor : isHovered ? hoverColor : meta.baseEmissive;
      const targetInt = isSelected ? 0.34 : isHovered ? 0.22 : meta.baseIntensity;
      mesh.material.emissive.lerp(targetColor, 0.16);
      mesh.material.emissiveIntensity = THREE.MathUtils.lerp(
        mesh.material.emissiveIntensity,
        targetInt,
        0.16
      );
    });

    controls.update();
    renderer.render(scene, camera);
  }

  animate();

  const resizeObserver = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w > 0 && h > 0) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
  });
  resizeObserver.observe(container);

  return {
    setExplode,
    setViewPreset,
    focusPart,
    zoomBy,
    resetView,
    destroy() {
      cancelAnimationFrame(animFrameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      controls.dispose();
      pmrem.dispose();
      renderer.dispose();
      hoverPill.remove();
      renderer.domElement.remove();
    },
  };
}
