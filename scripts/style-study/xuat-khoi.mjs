// Lấy khối của bộ icon 3D ra file .glb để thay vật liệu bằng Blender.
//   node xuat-khoi.mjs <repo> <thư mục ra> <clay|armor> <tên icon...>
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [, , ROOT, RA, style, ...ten] = process.argv;
const { icons } = JSON.parse(fs.readFileSync(path.join(ROOT, "data/icons-3d.json"), "utf8"));
const thieu = ten.filter((n) => !icons[n]);
if (thieu.length) throw new Error(`Không có trong bộ 3D: ${thieu.join(", ")}`);
fs.mkdirSync(RA, { recursive: true });
// Mở thêm hai hàm của máy dựng ngay lúc phục vụ file, không sửa engine.js trong repo.
const CUOI = "return{load,turn,ease,size,render,shoot,dispose}})()}";
const may = fs.readFileSync(path.join(ROOT, "src/lib/icon-3d/engine.js"), "utf8");
if (!may.includes(CUOI)) throw new Error("engine.js đã đổi phần cuối, sửa lại CUOI");
const trang = `<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three-mesh-bvh":"/node_modules/three-mesh-bvh/build/index.module.js"}}</script><canvas id="c"></canvas><script type="module">
import * as T from "three";
import { GLTFExporter } from "/node_modules/three/examples/jsm/exporters/GLTFExporter.js";
import { createEngine } from "/src/lib/icon-3d/engine.js";
const e = createEngine(document.getElementById("c"), { fine: 0.5 });
window.xuat = async (id, style) => {
  e.load(id, style, false);
  const goc = e.goc(), ra = new T.Group(), kho = new Map(), M = new T.Matrix4();
  goc.updateMatrixWorld(true);
  goc.traverse((m) => {
    if (!e.solid(m) || !m.visible) return;
    const v = [].concat(m.material)[0], s = v.userData.soft;
    const c = s ? new T.Color(s.p[1]) : v.color ? v.color.clone() : new T.Color("#888888");
    const khoa = c.getHexString() + (v.transparent ? "-trong" : "") + (v.metalness > 0.5 ? "-kim" : "");
    if (!kho.has(khoa)) { const x = new T.MeshStandardMaterial({ color: c, roughness: v.roughness ?? 0.5, metalness: v.metalness ?? 0 }); x.name = khoa; kho.set(khoa, x); }
    const lan = m.isInstancedMesh ? m.count : 1;
    for (let i = 0; i < lan; i++) {
      const g = new T.BufferGeometry(), a = m.geometry.attributes;
      g.setAttribute("position", new T.Float32BufferAttribute(Float32Array.from({ length: a.position.count * 3 }, (_, k) => a.position.getComponent(Math.floor(k / 3), k % 3)), 3));
      if (a.normal) g.setAttribute("normal", new T.Float32BufferAttribute(Float32Array.from({ length: a.normal.count * 3 }, (_, k) => a.normal.getComponent(Math.floor(k / 3), k % 3)), 3));
      if (m.geometry.index) g.setIndex(Array.from(m.geometry.index.array));
      if (m.isInstancedMesh) { m.getMatrixAt(i, M); g.applyMatrix4(M); }
      g.applyMatrix4(m.matrixWorld);
      ra.add(new T.Mesh(g, kho.get(khoa)));
    }
  });
  const b = new Uint8Array(await new GLTFExporter().parseAsync(ra, { binary: true }));
  let t = ""; for (let i = 0; i < b.length; i += 32768) t += String.fromCharCode(...b.subarray(i, i + 32768));
  return btoa(t);
};
</script>`;
const sv = http.createServer((q, r) => {
  const f = path.join(ROOT, path.normalize(q.url));
  if (q.url === "/") return r.setHeader("content-type", "text/html").end(trang);
  if (!/^\/(node_modules\/three|src\/lib\/icon-3d)/.test(q.url) || !fs.existsSync(f)) return r.writeHead(404).end();
  r.setHeader("content-type", "text/javascript").end(f.endsWith("engine.js") ? may.replace(CUOI, CUOI.replace("dispose}", "dispose,goc:()=>cur3.w,solid}")) : fs.readFileSync(f));
});
sv.listen(0, "127.0.0.1", async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), p = await b.newPage();
  p.on("pageerror", (e) => { console.error("Lỗi:", e.message); process.exit(1); });
  await p.goto(`http://127.0.0.1:${sv.address().port}/`);
  await p.waitForFunction(() => window.xuat, null, { timeout: 60000 });
  for (const n of ten) { const d = Buffer.from(await p.evaluate(([i, s]) => window.xuat(i, s), [icons[n].id, style === "armor" ? "arm" : style]), "base64"); fs.writeFileSync(path.join(RA, `${n}.glb`), d); console.log(n, (d.length / 1e6).toFixed(1), "MB"); }
  await b.close(); sv.close();
});
