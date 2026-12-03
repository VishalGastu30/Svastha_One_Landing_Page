'use client';

import { useEffect, useRef, useState } from 'react';

export type ToothCondition =
  | 'healthy'
  | 'cavity'
  | 'filled'
  | 'crown'
  | 'rct_needed'
  | 'rct_done'
  | 'fractured'
  | 'implant'
  | 'missing';

export const TOOTH_CONDITIONS: { key: ToothCondition; label: string; mark: string }[] = [
  { key: 'healthy', label: 'Healthy', mark: '' },
  { key: 'cavity', label: 'Cavity', mark: '●' },
  { key: 'filled', label: 'Filled', mark: '■' },
  { key: 'crown', label: 'Crown', mark: '▲' },
  { key: 'rct_needed', label: 'Root canal needed', mark: '!' },
  { key: 'rct_done', label: 'Root canal done', mark: '✓' },
  { key: 'fractured', label: 'Fractured', mark: '/' },
  { key: 'implant', label: 'Implant', mark: 'I' },
  { key: 'missing', label: 'Missing', mark: '×' },
];

export const ADULT_ARCHES = [
  ['18', '17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27', '28'],
  ['48', '47', '46', '45', '44', '43', '42', '41', '31', '32', '33', '34', '35', '36', '37', '38'],
];

export const PRIMARY_ARCHES = [
  ['55', '54', '53', '52', '51', '61', '62', '63', '64', '65'],
  ['85', '84', '83', '82', '81', '71', '72', '73', '74', '75'],
];

type ViewPreset = 'front' | 'upper' | 'lower' | 'left' | 'right';

interface Odontogram3DProps {
  dentition: 'adult' | 'primary';
  onDentitionChange: (d: 'adult' | 'primary') => void;
  teeth: Record<string, ToothCondition>;
  selectedCode: string;
  onSelectTooth: (code: string) => void;
}

const ENAMEL: [number, number, number] = [0.95, 0.93, 0.86];
const ROOT: [number, number, number] = [0.86, 0.74, 0.55];
const GUM: [number, number, number, number] = [0.90, 0.50, 0.53, 0.42];

const COLORS: Record<ToothCondition, [number, number, number, number]> = {
  healthy: [0.95, 0.93, 0.86, 1.0],
  cavity: [0.85, 0.47, 0.04, 1.0],
  filled: [0.15, 0.39, 0.92, 1.0],
  crown: [0.92, 0.70, 0.08, 1.0],
  rct_needed: [0.86, 0.15, 0.15, 1.0],
  rct_done: [0.05, 0.58, 0.53, 1.0],
  fractured: [0.92, 0.35, 0.05, 1.0],
  implant: [0.45, 0.53, 0.62, 1.0],
  missing: [0.50, 0.60, 0.68, 0.44],
};

function mat4Identity() {
  return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
}
function mat4Mul(a: Float32Array, b: Float32Array) {
  const out = new Float32Array(16);
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      out[j * 4 + i] =
        a[i] * b[j * 4] +
        a[4 + i] * b[j * 4 + 1] +
        a[8 + i] * b[j * 4 + 2] +
        a[12 + i] * b[j * 4 + 3];
    }
  }
  return out;
}
function mat4Perspective(fov: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fov / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}
function mat4Translate(m: Float32Array, x: number, y: number, z: number) {
  const t = mat4Identity();
  t[12] = x; t[13] = y; t[14] = z;
  return mat4Mul(m, t);
}
function mat4RotateX(m: Float32Array, a: number) {
  const c = Math.cos(a), s = Math.sin(a), r = mat4Identity();
  r[5] = c; r[6] = s; r[9] = -s; r[10] = c;
  return mat4Mul(m, r);
}
function mat4RotateY(m: Float32Array, a: number) {
  const c = Math.cos(a), s = Math.sin(a), r = mat4Identity();
  r[0] = c; r[2] = -s; r[8] = s; r[10] = c;
  return mat4Mul(m, r);
}
function mat4Scale(m: Float32Array, x: number, y: number, z: number) {
  const s = mat4Identity();
  s[0] = x; s[5] = y; s[10] = z;
  return mat4Mul(m, s);
}

interface ParsedModel {
  scale: number;
  meshes: Record<string, { offset: number; verts: number; indexOffset: number; indices: number }>;
  layouts: Record<
    string,
    Record<'upper' | 'lower', { gum: string; teeth: { x: number; y: number; z: number; yaw: number; lean: number; mesh: string }[] }>
  >;
  data: ArrayBuffer;
}

let modelCachePromise: Promise<ParsedModel> | null = null;
function loadTeethModel(): Promise<ParsedModel> {
  if (!modelCachePromise) {
    modelCachePromise = fetch('/models/teeth.bin?v=1')
      .then((res) => {
        if (!res.ok) throw new Error(`Tooth model failed: ${res.status}`);
        return res.arrayBuffer();
      })
      .then((buf) => {
        if (new TextDecoder().decode(new Uint8Array(buf, 0, 4)) !== 'SVT1') {
          throw new Error('Invalid tooth model');
        }
        const len = new DataView(buf).getUint32(4, true);
        const header = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, len))) as ParsedModel;
        header.data = buf.slice(8 + len);
        return header;
      });
  }
  return modelCachePromise;
}

function buildImplant(scale: number) {
  const rows = 90, seg = 28, length = 11.5;
  const verts = (rows + 1) * seg + 1;
  const buf = new ArrayBuffer(verts * 12);
  const view = new DataView(buf);
  const idx: number[] = [];
  const put = (i: number, x: number, y: number, z: number, nx: number, ny: number, nz: number) => {
    const o = i * 12;
    const l = Math.hypot(nx, ny, nz) || 1;
    view.setInt16(o, Math.round(x * scale), true);
    view.setInt16(o + 2, Math.round(y * scale), true);
    view.setInt16(o + 4, Math.round(z * scale), true);
    view.setUint8(o + 6, 0);
    view.setUint8(o + 7, 255);
    view.setInt8(o + 8, Math.round((nx / l) * 127));
    view.setInt8(o + 9, Math.round((ny / l) * 127));
    view.setInt8(o + 10, Math.round((nz / l) * 127));
  };
  for (let r = 0; r <= rows; r++) {
    const t = r / rows;
    const y = 1.2 - t * (length + 1.2);
    const thread = t > 0.16 ? Math.sin(t * Math.PI * 2 * 11) : 0;
    const rad = (2.1 - 0.9 * t * t) * (t > 0.96 ? 1 - (t - 0.96) * 12 : 1) + 0.28 * thread;
    const slope = t > 0.16 ? Math.cos(t * Math.PI * 2 * 11) * 0.8 : 0;
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      put(r * seg + i, Math.cos(a) * rad, y, Math.sin(a) * rad, Math.cos(a), slope, Math.sin(a));
      if (r < rows) {
        const p = r * seg + i;
        const q = r * seg + ((i + 1) % seg);
        idx.push(p, q, q + seg, p, q + seg, p + seg);
      }
    }
  }
  const tip = verts - 1;
  put(tip, 0, -length, 0, 0, -1, 0);
  for (let k = 0; k < seg; k++) idx.push(rows * seg + k, rows * seg + ((k + 1) % seg), tip);
  return { vertices: buf, indices: new Uint16Array(idx) };
}

/** 1:1 WebGL1 3D Odontogram replica from svastha-one/public/js/odontogram3d.js. */
export function Odontogram3D({
  dentition,
  onDentitionChange,
  teeth,
  selectedCode,
  onSelectTooth,
}: Odontogram3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState<ViewPreset | null>('front');
  const [showGums, setShowGums] = useState(true);
  const [show2d, setShow2d] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const teethRef = useRef(teeth);
  const selectedRef = useRef(selectedCode);
  const gumsRef = useRef(showGums);
  const show2dRef = useRef(show2d);
  const onSelectRef = useRef(onSelectTooth);
  const viewHandlerRef = useRef<((v: ViewPreset) => void) | null>(null);
  const markDirtyRef = useRef<(() => void) | null>(null);

  teethRef.current = teeth;
  selectedRef.current = selectedCode;
  gumsRef.current = showGums;
  show2dRef.current = show2d;
  onSelectRef.current = onSelectTooth;

  useEffect(() => {
    markDirtyRef.current?.();
  }, [teeth, selectedCode, showGums, show2d]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: true, alpha: true, preserveDrawingBuffer: false });
    if (!gl) {
      setWebglError(true);
      setShow2d(true);
      return;
    }

    let cancelled = false;
    let rafId = 0;

    const compileShader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'Shader error');
      return s;
    };

    const VS = [
      'attribute vec3 aPos;',
      'attribute vec3 aNorm;',
      'attribute vec2 aInfo;',
      'uniform mat4 uProj;',
      'uniform mat4 uModel;',
      'uniform float uUnit;',
      'varying vec3 vNorm;',
      'varying vec3 vPos;',
      'varying vec2 vInfo;',
      'void main(){',
      '  vec4 wp = uModel * vec4(aPos * uUnit, 1.0);',
      '  vPos = wp.xyz;',
      '  vInfo = aInfo;',
      '  vNorm = mat3(uModel) * aNorm;',
      '  gl_Position = uProj * wp;',
      '}',
    ].join('\n');

    const FS = [
      'precision mediump float;',
      'varying vec3 vNorm;',
      'varying vec3 vPos;',
      'varying vec2 vInfo;',
      'uniform vec4 uColor;',
      'uniform vec3 uRootColor;',
      'uniform float uSelected;',
      'uniform float uHovered;',
      'uniform float uGloss;',
      'uniform float uCrownOnly;',
      'uniform float uPickMode;',
      'void main(){',
      '  if (uCrownOnly > 0.5 && vInfo.x < 0.5) discard;',
      '  if (uPickMode > 0.5) { gl_FragColor = uColor; return; }',
      '  vec3 n = normalize(vNorm);',
      '  vec3 view = normalize(-vPos);',
      '  vec3 l1 = normalize(vec3(0.45, 0.65, 0.65));',
      '  vec3 l2 = normalize(vec3(-0.75, -0.15, 0.45));',
      '  float diff = 0.36 + 0.07 * n.y + max(dot(n, l1), 0.0) * 0.42 + max(dot(n, l2), 0.0) * 0.14 + max(dot(n, view), 0.0) * 0.20;',
      '  float spec = pow(max(dot(n, normalize(l1 + view)), 0.0), 48.0) * 0.34 * uGloss * mix(0.3, 1.0, vInfo.x);',
      '  float rim = pow(1.0 - abs(dot(n, view)), 3.0);',
      '  vec3 base = mix(uRootColor, uColor.rgb, vInfo.x);',
      '  vec3 col = base * diff * mix(vec3(0.55, 0.45, 0.35), vec3(1.0), vInfo.y) + vec3(spec) + vec3(rim * 0.08);',
      '  if (uHovered > 0.5 && uSelected < 0.5) col = mix(col, vec3(1.0), 0.14 + rim * 0.14);',
      '  if (uSelected > 0.05) col = mix(col, vec3(0.11, 0.32, 0.88), clamp((0.36 + rim * 0.4) * uSelected, 0.0, 0.85)) + vec3(0.05 * uSelected);',
      '  gl_FragColor = vec4(col, min(1.0, uColor.a * (1.0 + rim * 1.2)));',
      '}',
    ].join('\n');

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);

    const aLoc = {
      aPos: gl.getAttribLocation(prog, 'aPos'),
      aNorm: gl.getAttribLocation(prog, 'aNorm'),
      aInfo: gl.getAttribLocation(prog, 'aInfo'),
    };
    const uLoc = {
      uProj: gl.getUniformLocation(prog, 'uProj'),
      uModel: gl.getUniformLocation(prog, 'uModel'),
      uUnit: gl.getUniformLocation(prog, 'uUnit'),
      uColor: gl.getUniformLocation(prog, 'uColor'),
      uRootColor: gl.getUniformLocation(prog, 'uRootColor'),
      uSelected: gl.getUniformLocation(prog, 'uSelected'),
      uHovered: gl.getUniformLocation(prog, 'uHovered'),
      uGloss: gl.getUniformLocation(prog, 'uGloss'),
      uCrownOnly: gl.getUniformLocation(prog, 'uCrownOnly'),
      uPickMode: gl.getUniformLocation(prog, 'uPickMode'),
    };

    interface MeshBuf { vb: WebGLBuffer; ib: WebGLBuffer; count: number }
    interface SceneItem {
      id: number;
      code: string;
      arch: 'upper' | 'lower';
      mesh: MeshBuf;
      matrix: Float32Array;
      centre: [number, number, number];
      pickColor: [number, number, number, number];
    }

    const uploadMesh = (vertices: BufferSource, indices: Uint16Array): MeshBuf => {
      const vb = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, vb);
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
      const ib = gl.createBuffer()!;
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
      return { vb, ib, count: indices.length };
    };

    let items: SceneItem[] = [];
    let gums: { arch: 'upper' | 'lower'; mesh: MeshBuf }[] = [];
    let implantMesh: MeshBuf | null = null;
    let unit = 1;
    const centres: Record<'all' | 'upper' | 'lower', [number, number, number]> = {
      all: [0, 0, 0], upper: [0, 0, 0], lower: [0, 0, 0],
    };
    const radius: Record<'all' | 'upper' | 'lower', number> = { all: 40, upper: 35, lower: 35 };

    const pickFb = gl.createFramebuffer()!;
    const pickTex = gl.createTexture()!;
    const pickRb = gl.createRenderbuffer()!;
    let pickW = 0, pickH = 0;

    const resizePick = (w: number, h: number) => {
      pickW = w; pickH = h;
      gl.bindTexture(gl.TEXTURE_2D, pickTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindRenderbuffer(gl.RENDERBUFFER, pickRb);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
      gl.bindFramebuffer(gl.FRAMEBUFFER, pickFb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, pickTex, 0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, pickRb);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    };

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let rotX = 0.06, rotY = 0.0, zoom = 1;
    let archView: 'all' | 'upper' | 'lower' = 'all';
    let targetRotX = rotX, targetRotY = rotY, targetZoom = zoom;
    let velX = 0, velY = 0;
    let curCenter: [number, number, number] = [0, 0, 0];
    let targetCenter: [number, number, number] = [0, 0, 0];
    let curRadius = 40, targetRadius = 40;
    let gumAlpha = GUM[3];
    let hoveredId = 0;
    let dirty = true, pickDirty = true, ready = false, isVisible = true;

    const markDirty = () => {
      dirty = true;
      pickDirty = true;
      if (ready && !rafId && isVisible) rafId = requestAnimationFrame(loop);
    };
    markDirtyRef.current = markDirty;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(200, Math.round(rect.width * dpr));
      const h = Math.max(180, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
        dirty = true; pickDirty = true;
      }
      if (pickW !== w || pickH !== h) {
        resizePick(w, h);
        pickDirty = true;
      }
    };

    const drawMesh = (m: MeshBuf) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, m.vb);
      gl.vertexAttribPointer(aLoc.aPos, 3, gl.SHORT, false, 12, 0);
      gl.vertexAttribPointer(aLoc.aInfo, 2, gl.UNSIGNED_BYTE, true, 12, 6);
      gl.vertexAttribPointer(aLoc.aNorm, 3, gl.BYTE, true, 12, 8);
      gl.enableVertexAttribArray(aLoc.aPos);
      gl.enableVertexAttribArray(aLoc.aInfo);
      gl.enableVertexAttribArray(aLoc.aNorm);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib);
      gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_SHORT, 0);
    };

    const mix = (a: number[], b: number[], k: number): [number, number, number] => [
      a[0] + (b[0] - a[0]) * k,
      a[1] + (b[1] - a[1]) * k,
      a[2] + (b[2] - a[2]) * k,
    ];

    const toothColours = (condition: ToothCondition) => {
      const c = COLORS[condition] || COLORS.healthy;
      if (condition === 'healthy') return { crown: ENAMEL, root: ROOT, alpha: 1 };
      if (condition === 'rct_needed' || condition === 'rct_done') {
        return { crown: mix(ENAMEL, c, 0.35), root: mix(ROOT, c, 0.9), alpha: 1 };
      }
      if (condition === 'missing') return { crown: c.slice(0, 3) as [number, number, number], root: c.slice(0, 3) as [number, number, number], alpha: c[3] };
      return { crown: mix(ENAMEL, c, 0.82), root: ROOT, alpha: 1 };
    };

    const render = (pickMode: boolean, now = 0) => {
      resize();
      gl.bindFramebuffer(gl.FRAMEBUFFER, pickMode ? pickFb : null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      gl.disable(gl.CULL_FACE);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      const fov = 0.5;
      const aspect = canvas.width / canvas.height;
      const half = Math.tan(fov / 2) * Math.min(1, aspect / 1.15);
      const distance = (curRadius / half) * zoom;

      gl.useProgram(prog);
      gl.uniformMatrix4fv(uLoc.uProj, false, mat4Perspective(fov, aspect, Math.max(5, distance - 90), distance + 90));
      gl.uniform1f(uLoc.uUnit, unit);
      gl.uniform1f(uLoc.uPickMode, pickMode ? 1.0 : 0.0);

      let base = mat4Translate(mat4Identity(), 0, 0, -distance);
      base = mat4RotateX(base, rotX);
      base = mat4RotateY(base, rotY);
      base = mat4Translate(base, -curCenter[0], -curCenter[1], -curCenter[2]);

      const visible = items.filter((it) => archView === 'all' || it.arch === archView);
      const curTeeth = teethRef.current;
      const curSelected = selectedRef.current;
      const pulse = reducedMotion ? 1.0 : 0.9 + 0.2 * (0.5 + 0.5 * Math.sin(now * 0.004));

      const drawTooth = (it: SceneItem) => {
        const cond = curTeeth[it.code] || 'healthy';
        const isGhost = cond === 'missing';
        const selected = it.code === curSelected;
        const hovered = it.id === hoveredId;
        const col = toothColours(cond);
        const isImplant = cond === 'implant';

        gl.uniformMatrix4fv(uLoc.uModel, false, mat4Mul(base, it.matrix));
        gl.uniform1f(uLoc.uSelected, selected ? pulse : 0.0);
        gl.uniform1f(uLoc.uHovered, hovered ? 1.0 : 0.0);
        gl.uniform1f(uLoc.uGloss, isGhost ? 0.0 : 1.0);
        gl.uniform1f(uLoc.uCrownOnly, isImplant ? 1.0 : 0.0);
        gl.uniform4fv(
          uLoc.uColor,
          pickMode ? it.pickColor : [col.crown[0], col.crown[1], col.crown[2], selected ? Math.max(col.alpha, 0.65) : col.alpha]
        );
        gl.uniform3fv(uLoc.uRootColor, col.root);
        drawMesh(it.mesh);
        if (isImplant && implantMesh) {
          const metal = COLORS.implant;
          gl.uniform1f(uLoc.uCrownOnly, 0.0);
          gl.uniform1f(uLoc.uGloss, 2.5);
          gl.uniform3fv(uLoc.uRootColor, [metal[0], metal[1], metal[2]]);
          drawMesh(implantMesh);
        }
      };

      visible.forEach((it) => {
        const cond = curTeeth[it.code] || 'healthy';
        if (pickMode || cond !== 'missing') drawTooth(it);
      });

      if (!pickMode) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        visible.forEach((it) => {
          if ((curTeeth[it.code] || 'healthy') === 'missing') drawTooth(it);
        });
        if (gumAlpha > 0.005) {
          gl.enable(gl.CULL_FACE);
          gl.uniformMatrix4fv(uLoc.uModel, false, base);
          gl.uniform1f(uLoc.uSelected, 0.0);
          gl.uniform1f(uLoc.uHovered, 0.0);
          gl.uniform1f(uLoc.uGloss, 0.5);
          gl.uniform1f(uLoc.uCrownOnly, 0.0);
          gl.uniform4fv(uLoc.uColor, [GUM[0], GUM[1], GUM[2], gumAlpha]);
          gl.uniform3fv(uLoc.uRootColor, [GUM[0], GUM[1], GUM[2]]);
          gums.forEach((g) => {
            if (archView === 'all' || g.arch === archView) drawMesh(g.mesh);
          });
          gl.disable(gl.CULL_FACE);
        }
        gl.depthMask(true);
      }

      if (pickMode) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        pickDirty = false;
      }
    };

    const stepValue = (cur: number, target: number, factor: number) => {
      const diff = target - cur;
      if (reducedMotion || Math.abs(diff) < 0.0008) return target;
      return cur + diff * factor;
    };

    let lastFrame = 0;
    const loop = (now: number) => {
      rafId = 0;
      if (cancelled || !isVisible || show2dRef.current) return;

      const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
      lastFrame = now;
      const k = 1 - Math.exp(-12 * dt);

      if (!dragging && !reducedMotion && (Math.abs(velX) > 0.0001 || Math.abs(velY) > 0.0001)) {
        targetRotY += velY;
        targetRotX = Math.max(-1.5708, Math.min(1.5708, targetRotX + velX));
        const damp = Math.exp(-7.5 * dt);
        velX *= damp;
        velY *= damp;
      }

      const targetGum = gumsRef.current ? GUM[3] : 0.0;
      const prevRotX = rotX, prevRotY = rotY, prevZoom = zoom, prevRadius = curRadius, prevGum = gumAlpha;
      rotX = stepValue(rotX, targetRotX, k);
      rotY = stepValue(rotY, targetRotY, k);
      zoom = stepValue(zoom, targetZoom, k);
      curRadius = stepValue(curRadius, targetRadius, k);
      gumAlpha = stepValue(gumAlpha, targetGum, k);

      let moving = false;
      for (let a = 0; a < 3; a++) {
        if (Math.abs(targetCenter[a] - curCenter[a]) > 0.001) {
          curCenter[a] = stepValue(curCenter[a], targetCenter[a], k);
          dirty = true;
          pickDirty = true;
          moving = true;
        }
      }

      if (rotX !== prevRotX || rotY !== prevRotY || zoom !== prevZoom || curRadius !== prevRadius) {
        dirty = true;
        pickDirty = true;
        moving = true;
      }
      if (gumAlpha !== prevGum) {
        dirty = true;
        moving = true;
      }
      if (!reducedMotion && (Math.abs(velX) > 0.0001 || Math.abs(velY) > 0.0001)) moving = true;

      if (dirty) {
        dirty = false;
        render(false, now);
      }

      if (moving || dirty) {
        rafId = requestAnimationFrame(loop);
      } else {
        lastFrame = 0;
      }
    };

    const setViewPreset = (v: ViewPreset) => {
      velX = 0; velY = 0;
      targetZoom = 1;
      archView = v === 'upper' || v === 'lower' ? v : 'all';
      targetCenter = [...centres[archView]];
      targetRadius = radius[archView];
      if (v === 'front') { targetRotX = 0.06; targetRotY = 0; }
      else if (v === 'upper') { targetRotX = -1.5708; targetRotY = 0; }
      else if (v === 'lower') { targetRotX = 1.5708; targetRotY = 0; }
      else if (v === 'left') { targetRotX = 0.08; targetRotY = -1.35; }
      else if (v === 'right') { targetRotX = 0.08; targetRotY = 1.35; }
      setView(v);
      markDirty();
    };
    viewHandlerRef.current = setViewPreset;

    const pickIdAt = (clientX: number, clientY: number) => {
      if (!ready) return 0;
      if (pickDirty) render(true);
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return 0;
      const px = Math.round(((clientX - rect.left) * canvas.width) / rect.width);
      const py = Math.round(((rect.bottom - clientY) * canvas.height) / rect.height);
      if (px < 0 || py < 0 || px >= canvas.width || py >= canvas.height) return 0;
      const buf = new Uint8Array(4);
      gl.bindFramebuffer(gl.FRAMEBUFFER, pickFb);
      gl.readPixels(px, py, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, buf);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return buf[0] + (buf[1] << 8);
    };

    const pointers = new Map<number, { x: number; y: number }>();
    let dragging = false, moved = 0, lastX = 0, lastY = 0, lastPinch = 0;
    const clampRotX = (x: number) => Math.max(-1.5708, Math.min(1.5708, x));
    const clampZoom = (z: number) => Math.max(0.45, Math.min(1.6, z));

    const onPointerDown = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      velX = 0; velY = 0;
      if (pointers.size === 1) {
        dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY;
      } else if (pointers.size === 2) {
        const pts = Array.from(pointers.values());
        lastPinch = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointers.has(e.pointerId)) {
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 2) {
          const pts = Array.from(pointers.values());
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (lastPinch > 0) {
            targetZoom = clampZoom(targetZoom - (dist - lastPinch) * 0.003);
            zoom = targetZoom;
            markDirty();
          }
          lastPinch = dist;
          moved += 10;
          return;
        }
        if (!dragging) return;
        const dx = e.clientX - lastX, dy = e.clientY - lastY;
        moved += Math.hypot(dx, dy);
        const dYaw = dx * 0.009, dPitch = dy * 0.009;
        targetRotY += dYaw;
        targetRotX = clampRotX(targetRotX + dPitch);
        rotY = targetRotY; rotX = targetRotX;
        velY = Math.max(-0.08, Math.min(0.08, dYaw));
        velX = Math.max(-0.08, Math.min(0.08, dPitch));
        lastX = e.clientX; lastY = e.clientY;
        setView(null);
        markDirty();
        return;
      }
      if (ready && e.pointerType !== 'touch') {
        const hid = pickIdAt(e.clientX, e.clientY);
        if (hid !== hoveredId) {
          hoveredId = hid;
          canvas.style.cursor = hid ? 'pointer' : 'grab';
          markDirty();
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasSingle = pointers.size === 1 && dragging && moved < 6;
      pointers.delete(e.pointerId);
      if (pointers.size === 0) dragging = false;
      if (wasSingle && e.type === 'pointerup') {
        const id = pickIdAt(e.clientX, e.clientY);
        if (id > 0) {
          const hit = items.find((it) => it.id === id);
          if (hit) onSelectRef.current(hit.code);
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetZoom = clampZoom(targetZoom + e.deltaY * 0.0008);
      markDirty();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      let handled = true;
      if (e.key === 'ArrowLeft') { targetRotY -= 0.14; setView(null); }
      else if (e.key === 'ArrowRight') { targetRotY += 0.14; setView(null); }
      else if (e.key === 'ArrowUp') { targetRotX = clampRotX(targetRotX - 0.12); setView(null); }
      else if (e.key === 'ArrowDown') { targetRotX = clampRotX(targetRotX + 0.12); setView(null); }
      else if (e.key === '+' || e.key === '=') { targetZoom = clampZoom(targetZoom - 0.12); }
      else if (e.key === '-') { targetZoom = clampZoom(targetZoom + 0.12); }
      else if (e.key === 'r' || e.key === 'R') { setViewPreset('front'); return; }
      else handled = false;
      if (handled) { e.preventDefault(); markDirty(); }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && ready) markDirty();
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', markDirty);

    loadTeethModel()
      .then((model) => {
        if (cancelled) return;
        unit = 1 / model.scale;
        const cache: Record<string, MeshBuf> = {};
        const mesh = (name: string) => {
          if (!cache[name]) {
            const m = model.meshes[name];
            cache[name] = uploadMesh(
              new Uint8Array(model.data, m.offset, m.verts * 12),
              new Uint16Array(model.data, m.indexOffset, m.indices)
            );
          }
          return cache[name];
        };
        const screw = buildImplant(model.scale);
        implantMesh = uploadMesh(screw.vertices, screw.indices);

        const layout = model.layouts[dentition] || model.layouts.adult;
        gums = (['upper', 'lower'] as const).map((arch) => ({ arch, mesh: mesh(layout[arch].gum) }));

        const arches = dentition === 'primary' ? PRIMARY_ARCHES : ADULT_ARCHES;
        const codes = arches.flat();
        items = [];
        codes.forEach((code, i) => {
          const q = Number(code[0]);
          const isUpper = q === 1 || q === 2 || q === 5 || q === 6;
          const isRight = q === 1 || q === 4 || q === 5 || q === 8;
          const arch = isUpper ? 'upper' : 'lower';
          const place = layout[arch].teeth[Number(code[1]) - 1];
          if (!place) return;
          const side = isRight ? -1 : 1;
          let m = mat4Translate(mat4Identity(), side * place.x, place.y, place.z);
          m = mat4RotateY(m, side * place.yaw);
          m = mat4RotateX(m, isUpper ? -place.lean : place.lean);
          m = mat4Scale(m, -side, isUpper ? -1 : 1, 1);
          items.push({
            id: i + 1,
            code,
            arch,
            mesh: mesh(place.mesh),
            matrix: m,
            centre: [side * place.x, place.y, place.z],
            pickColor: [((i + 1) & 255) / 255, (((i + 1) >> 8) & 255) / 255, 0.5, 1.0],
          });
        });

        (['all', 'upper', 'lower'] as const).forEach((key) => {
          const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
          (['upper', 'lower'] as const).forEach((arch) => {
            if (key !== 'all' && key !== arch) return;
            layout[arch].teeth.forEach((p) => {
              [[p.x, p.y, p.z], [-p.x, p.y, p.z]].forEach((c) => {
                for (let a = 0; a < 3; a++) {
                  lo[a] = Math.min(lo[a], c[a]);
                  hi[a] = Math.max(hi[a], c[a]);
                }
              });
            });
          });
          centres[key] = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2];
          const span = Math.max(hi[0] - lo[0], hi[2] - lo[2]) / 2;
          radius[key] = span + (key === 'all' ? 11 : 7);
        });

        curCenter = [...centres.all];
        targetCenter = [...centres.all];
        curRadius = radius.all;
        targetRadius = radius.all;
        ready = true;
        setWebglReady(true);
        markDirty();
      })
      .catch(() => {
        if (!cancelled) {
          setWebglError(true);
          setShow2d(true);
        }
      });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', markDirty);
    };
  }, [dentition]);

  const arches = dentition === 'primary' ? PRIMARY_ARCHES : ADULT_ARCHES;

  return (
    <div className="b-card space-y-3">
      {/* Toolbar: Dentition + Camera Presets + Gums + 2D Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex rounded-full bg-[#E8ECEA]/80 p-0.5">
            <button
              type="button"
              onClick={() => onDentitionChange('adult')}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                dentition === 'adult' ? 'bg-white text-[#111413] shadow-2xs' : 'text-[#3A4240]'
              }`}
            >
              Adult (32)
            </button>
            <button
              type="button"
              onClick={() => onDentitionChange('primary')}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                dentition === 'primary' ? 'bg-white text-[#111413] shadow-2xs' : 'text-[#3A4240]'
              }`}
            >
              Primary (20)
            </button>
          </div>

          {!show2d && !webglError && (
            <div className="flex flex-wrap gap-1" role="group" aria-label="3D camera views">
              {(['front', 'upper', 'lower', 'left', 'right'] as const).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => viewHandlerRef.current?.(preset)}
                  aria-pressed={view === preset}
                  className={`sv-btn !min-h-[28px] !px-2.5 !text-[11.5px] capitalize ${
                    view === preset ? 'primary' : 'quiet'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {!show2d && !webglError && (
            <button
              type="button"
              onClick={() => setShowGums((g) => !g)}
              aria-pressed={showGums}
              className="sv-btn quiet !min-h-[28px] !px-2.5 !text-[11.5px]"
            >
              {showGums ? 'Hide gums' : 'Show gums'}
            </button>
          )}
          {!webglError && (
            <button
              type="button"
              onClick={() => setShow2d((s) => !s)}
              aria-pressed={show2d}
              className="sv-btn !min-h-[28px] !px-2.5 !text-[11.5px]"
            >
              {show2d ? 'Show 3D model' : 'Show 2D chart'}
            </button>
          )}
        </div>
      </div>

      {/* 3D WebGL Canvas */}
      {!webglError && (
        <div className="odo-stage" hidden={show2d}>
          <canvas
            ref={canvasRef}
            className="odo-canvas"
            tabIndex={0}
            aria-label={`Interactive 3D dental model (${dentition}). Drag to rotate, scroll to zoom, tap a tooth to inspect.`}
          />
          <div className="odo-hint">
            {webglReady
              ? 'Drag to rotate · Scroll or pinch to zoom · Tap any tooth to inspect'
              : 'Loading 3D dental model…'}
          </div>
        </div>
      )}

      {/* 2D FDI Fallback / Toggle View */}
      {show2d && (
        <div className="overflow-x-auto pb-1">
          {arches.map((row, ri) => (
            <div
              key={ri}
              className={`grid gap-1 ${ri ? 'mt-3' : ''}`}
              style={{ gridTemplateColumns: `repeat(${row.length}, minmax(30px, 1fr))` }}
            >
              {row.map((code) => {
                const c = teeth[code] || 'healthy';
                const meta = TOOTH_CONDITIONS.find((x) => x.key === c)!;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onSelectTooth(code)}
                    aria-pressed={selectedCode === code}
                    aria-label={`Tooth ${code}: ${meta.label}`}
                    className={`tooth c-${c} ${selectedCode === code ? 'sel' : ''}`}
                  >
                    <span className="code">{code}</span>
                    <span className="mark" aria-hidden="true">{meta.mark}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
