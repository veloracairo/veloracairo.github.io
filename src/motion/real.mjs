// Real models: the car, and the blooms in the bouquet. Loaded only when one of them is about to be shown.
import * as X from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
const bank = {};
// Every part comes back in plain numbers, in the model's own space, ready to be placed.
export const load = url => bank[url] ??= new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url).then(g => { const parts = {}; g.scene.updateMatrixWorld(true); g.scene.traverse(o => { if (!o.isMesh && !o.isLineSegments) return; const s = o.geometry, n = new X.BufferGeometry(); for (const [k, a] of Object.entries(s.attributes)) { const f = new Float32Array(a.count * a.itemSize); for (let i = 0; i < a.count; i++) for (let j = 0; j < a.itemSize; j++) f[i * a.itemSize + j] = a.getComponent(i, j); n.setAttribute(k, new X.BufferAttribute(f, a.itemSize)); } if (o.isMesh) n.setIndex(s.index); n.applyMatrix4(o.matrixWorld); parts[o.material.name] = { geo: n, map: o.material.map }; }); return parts; }).catch(e => { delete bank[url]; throw e; });
// The outline of a part: its open edges and sharp folds, as fine glowing lines.
const inks = {}, ink = (w, o, c) => inks[[w, o, c]] ??= new LineMaterial({ color: c, linewidth: w, transparent: true, opacity: o, blending: X.AdditiveBlending, depthWrite: false, toneMapped: false });
export const drawn = (geo, w = 1.3, o = .8, c = '#dffaff') => { const l = new LineSegments2(new LineSegmentsGeometry().setPositions(geo.attributes.position.array), ink(w, o, c)); l.frustumCulled = false; return l; };
export const outline = (geo, angle, min = 0, w = 1.3, o = .8, c = '#dffaff') => { const p = new X.EdgesGeometry(geo, angle).attributes.position.array, q = []; for (let i = 0; i < p.length; i += 6) if (Math.hypot(p[i] - p[i + 3], p[i + 1] - p[i + 4], p[i + 2] - p[i + 5]) >= min) q.push(...p.subarray(i, i + 6)); const g = new LineSegmentsGeometry().setPositions(q), l = new LineSegments2(g, ink(w, o, c)); l.frustumCulled = false; return l; };
