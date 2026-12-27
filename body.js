// 主人公の体（ホリダッシュから。tools/pack.py が取り出す）
window.makeBody=(THREE,H,faceTex)=>{const V=new THREE.Vector3(),TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const SKIN = 0xb97f63;
function paintFace(src) {
  const sk = src.getObjectByName('skull'), skin = sk.material; skin.color.set(SKIN);
  const t = faceTex; t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const face = skin.clone(); face.name = 'hero_face'; face.color.set(0xffffff); face.map = t; sk.material = face;
  face.emissive.set(0xffffff); face.emissiveMap = t; face.emissiveIntensity = 0.13; skin.emissive.set(SKIN); skin.emissiveIntensity = 0.1;      // 暗い夜でも、顔つきが分かるように
  // 髪: 毛束1本ずつの向きのまま光らせると、遠くでちらついて巻き毛に見える。光は、頭の丸みで受ける
  const hr = src.getObjectByName('hair'), p = hr.geometry.attributes.position, n = hr.geometry.attributes.normal; hr.material.userData.grain = true; hr.material.roughness = 0.78; hr.material.color.set(0x221c1a); hr.castShadow = false;   // 影は、頭の形だけで落とす（軽くするため）
  for (let i = 0; i < p.count; i++) { V.set(p.getX(i), p.getY(i) - 0.07, p.getZ(i) + 0.004).normalize(); V.set(V.x * 0.7 + n.getX(i) * 0.3, V.y * 0.7 + n.getY(i) * 0.3, V.z * 0.7 + n.getZ(i) * 0.3).normalize(); n.setXYZ(i, V.x, V.y, V.z); }
}
// あごの裏と、首の上のほうを暗くする（あごと首の境目が、はっきり分かれて見えるように）
function shadeNeck(src) {
  const paint = (m, f) => { const g = m.geometry, p = g.attributes.position, n = g.attributes.normal, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const k = f(p.getY(i), n.getY(i)); c[i * 3] = k; c[i * 3 + 1] = k * k * 0.15 + k * 0.85; c[i * 3 + 2] = k * k * 0.3 + k * 0.7; } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); m.material.vertexColors = true; };
  const nk = src.getObjectByName('neck'), sk = src.getObjectByName('skull'), y0 = nk.position.y; nk.material = nk.material.clone(); nk.material.name = 'hero_neck';
  for (const s of ['L', 'R']) { const e = src.getObjectByName('ear' + s); e.material = e.material.clone(); e.material.name = 'hero_ear'; e.material.color.set(0xa86a50); }      // 耳は、顔より少し濃く赤い
  paint(nk, y => 1 - 0.36 * smooth((y + y0 - 0.335) / 0.05));
  paint(sk, (y, ny) => 1 - 0.4 * smooth((-ny - 0.45) / 0.4) * smooth((0.03 - y) / 0.03));
}
// 腕と足: 輪切りを重ねた、1つながりの形。関節の前後で2つの骨に重みを分けるので、曲げても、つぎ目や玉が出ない
// secs = [下への高さ, 横の半分, 前後の半分, 外へのずれ, 前へのずれ]（つけ根が 0。前は +、うしろは -）
const ARM = [[0.062, 0.006, 0.007, -0.02, 0], [0.056, 0.02, 0.023, -0.018, 0], [0.046, 0.033, 0.037, -0.014, 0], [0.03, 0.047, 0.05, -0.006, 0], [0.004, 0.054, 0.056, 0, 0], [-0.035, 0.054, 0.057, 0.003, 0], [-0.075, 0.05, 0.055, 0.003, 0.003],
  [-0.115, 0.048, 0.056, 0.003, 0.008], [-0.155, 0.045, 0.053, 0.001, 0.007], [-0.2, 0.04, 0.044, 0, 0.002], [-0.24, 0.038, 0.04, 0, 0], [-0.27, 0.043, 0.042, 0.002, 0.002],
  [-0.305, 0.043, 0.04, 0.002, 0.002], [-0.35, 0.036, 0.033, 0.001, 0], [-0.4, 0.028, 0.025, 0, 0], [-0.432, 0.025, 0.021, 0, 0],
  [-0.446, 0.026, 0.026, 0, 0.002], [-0.466, 0.027, 0.036, 0, 0.004], [-0.492, 0.027, 0.039, 0, 0.006], [-0.514, 0.024, 0.034, -0.002, 0.008], [-0.528, 0.015, 0.022, -0.003, 0.009]];   // 終わりは、軽くにぎった手
const LEG = [[0.062, 0.008, 0.009, -0.008, 0], [0.045, 0.05, 0.056, -0.006, 0], [0.01, 0.07, 0.076, 0.002, 0], [-0.04, 0.072, 0.081, 0.004, 0.004], [-0.09, 0.068, 0.078, 0.003, 0.007], [-0.14, 0.062, 0.07, 0.001, 0.006],
  [-0.19, 0.055, 0.06, 0, 0.003], [-0.232, 0.049, 0.053, 0, 0.004], [-0.262, 0.047, 0.051, 0, 0.002], [-0.295, 0.047, 0.052, 0, -0.006], [-0.335, 0.049, 0.057, 0.001, -0.013],
  [-0.38, 0.044, 0.049, 0, -0.009], [-0.425, 0.035, 0.037, 0, -0.003], [-0.462, 0.029, 0.031, 0, 0], [-0.5, 0.028, 0.03, 0, 0]];
// 服の層（そで・半ズボン・長ズボン）: 体の形を少し太らせて重ねる。すそは少し広げて、内へ折り返す
function shell(secs, y0, y1, d, hem = 0) {
  const at = y => { let i = 0; while (i < secs.length - 2 && secs[i + 1][0] > y) i++; const a = secs[i], b = secs[i + 1], t = clamp((a[0] - y) / (a[0] - b[0]), 0, 1); return a.map((v, k) => lerp(v, b[k], t)); };
  const ys = [y0, ...secs.map(q => q[0]).filter(y => y < y0 - 0.004 && y > y1 + 0.004), y1];
  const out = ys.map((y, i) => { const q = at(y), e = i === ys.length - 1 ? hem : 0; if (!i) return [y - 0.003, 0.002, 0.002, q[3], q[4]];   /* 上のはしは、丸く閉じる（肩に、でっぱりが出ないように） */ return [y, q[1] + d + e, q[2] + d + e, q[3], q[4]]; });
  const q = at(y1); out.push([y1 + 0.003, q[1] + 0.002, q[2] + 0.002, q[3], q[4]]); return out;
}
function limbSkin(root, skel, yJ, secs, mat, name) {
  const top = skel.bones[0], inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), A = top.getWorldPosition(new THREE.Vector3()).applyMatrix4(inv), sx = A.x < 0 ? -1 : 1;
  const N = 18, R = secs.length, pos = [], uv = [], si = [], sw = [], idx = [];
  const put = (x, y, z, u) => { pos.push(A.x + x * sx, A.y + y, A.z + z); uv.push(u * 1.4, y * 5); const w = smooth((yJ + 0.04 - y) / 0.08); si.push(0, 1, 0, 0); sw.push(1 - w, w, 0, 0); };
  for (const [y, rx, rz, ox, oz] of secs) for (let j = 0; j <= N; j++) { const a = Math.PI + j / N * TAU; put(ox + Math.cos(a) * rx, y, oz + Math.sin(a) * rz, j / N); }   // 合わせ目は、体の内がわ
  const tri = (a, b, c) => sx > 0 ? idx.push(a, b, c) : idx.push(a, c, b);
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; tri(a, a + 1, b); tri(a + 1, b + 1, b); }
  const cap = (i, flip) => { const q = secs[i], c = pos.length / 3; put(q[3], q[0], q[4], 0.5); for (let j = 0; j < N; j++) { const a = i * (N + 1) + j; flip ? tri(c, a, a + 1) : tri(c, a + 1, a); } };
  cap(0, false); cap(R - 1, true);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(idx); g.computeVertexNormals();
  const nm = g.attributes.normal;   // 合わせ目の両がわの向きをそろえる（線が出ないように）
  for (let i = 0; i < R; i++) { const a = i * (N + 1), b = a + N; V.set(nm.getX(a) + nm.getX(b), nm.getY(a) + nm.getY(b), nm.getZ(a) + nm.getZ(b)).normalize(); nm.setXYZ(a, V.x, V.y, V.z); nm.setXYZ(b, V.x, V.y, V.z); }
  const m = new THREE.SkinnedMesh(g, mat); m.name = name; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; root.add(m); m.updateMatrixWorld(true); m.bind(skel); return m;
}
function buildLimbs(src) {
  const skin = src.getObjectByName('neck').material, shirt = src.getObjectByName('torso').material, pants = src.getObjectByName('pelvis').material;
  src.updateMatrixWorld(true);
  for (const s of ['L', 'R']) {
    const arm = new THREE.Skeleton([H['arm' + s], H['elbow' + s]]), leg = new THREE.Skeleton([H['leg' + s], H['knee' + s]]);
    const ya = H['elbow' + s].position.y, yl = H['knee' + s].position.y;   // 関節までの高さ（下がマイナス）
    limbSkin(src, arm, ya, ARM, skin, 'arm_' + s);
    limbSkin(src, arm, ya, shell(ARM, 0.07, -0.105, 0.006, 0.003), shirt, 'sleeve' + s);       // 半そで
    limbSkin(src, arm, ya, shell(ARM, 0.07, -0.425, 0.006, 0.002), shirt, 'lsleeve' + s);      // 長そで
    limbSkin(src, leg, yl, LEG, skin, 'leg_' + s);
    limbSkin(src, leg, yl, shell(LEG, 0.07, -0.135, 0.009, 0.004), pants, 'shorts' + s);       // 半ズボン
    limbSkin(src, leg, yl, shell(LEG, 0.07, -0.47, 0.008, 0.004), pants, 'lpants' + s);        // 長ズボン
  }
}

return {paintFace,buildLimbs,shadeNeck};};
