import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Dùng chung: ô vuông bo góc vách mềm, có chấm bên trong (Fill: chấm là lỗ khoét đi theo) =====
const so = (v) => `${+v.toFixed(2)}`.replace(/^(-?)0\./, "$1."), W = 5.6;
/** Gom nhiều hình cùng màu vào một nhóm thuộc tính cho nhẹ. f: net hay mang; hinh: [[bộ phận, đường, chỉ hiện lúc động], ...]. */
export const gopHinh = (f, c, hinh) => f("x", "", c).replace(/^<path /, '<g data-lop="" ').replace(/ ?data-part="x"/, "").replace(/ d="".*$/, ">") + hinh.map(([n, d, an]) => `<path data-part="${n}" d="${d}"${an ? ` ${AN}` : ""}/>`).join("") + "</g>";
/** Ô cạnh giữa nét cách tâm b, góc r; buou: [vách trên, phải, dưới, trái phồng ra bao nhiêu, tâm bướu lệch giữa cạnh bao nhiêu (trục y của vách phải, trái)]. */
export const oBuou = (b, r, [tren = 0, phai = 0, duoi = 0, trai = 0, lech = 0] = []) => {
  const xoay = (k, x, y) => [[x, y], [-y, x], [-x, -y], [y, -x]][k], noi = (V) => V.map((v) => +v.toFixed(2)).map((v) => so(v)).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
  // Viết bằng bước tương đối, cộng từ số đã làm tròn để không trôi.
  let q = [0, 0]; const D = [], tron2 = (p) => p.map((v) => +v.toFixed(2)), T = (k, x, y) => tron2(xoay(k, x, y).map((v) => v + 12)), C = (...P) => { D.push("c" + noi(P.flatMap((p) => [p[0] - q[0], p[1] - q[1]]))); q = P.at(-1); }, L1 = (p) => { const x = +(p[0] - q[0]).toFixed(2), y = +(p[1] - q[1]).toFixed(2); if (x || y) D.push(!y ? `h${so(x)}` : !x ? `v${so(y)}` : `l${noi([x, y])}`); q = p; };
  const L = b - r, k0 = 0.5523 * r, M = T(0, -L, -b);
  q = M;
  [[tren, 0], [phai, lech], [duoi, 0], [trai, -lech]].forEach(([a, c], k) => {
    // Chân bướu hẹp lại khi tâm bướu lệch về góc, để không đè lên góc bo.
    if (Math.abs(a) >= 0.02) {
      const x0 = Math.max(-L, c - W), x1 = Math.min(L, c + W), m = Math.max(-L + 1.5, Math.min(L - 1.5, c));
      L1(T(k, x0, -b)); C(T(k, x0 + (m - x0) * 0.42, -b), T(k, m - (m - x0) * 0.68, -b - a), T(k, m, -b - a)); C(T(k, m + (x1 - m) * 0.68, -b - a), T(k, x1 - (x1 - m) * 0.42, -b), T(k, x1, -b));
    }
    L1(T(k, L, -b)); C(T(k, L + k0, -b), T(k, b, -b + r - k0), T(k, b, -b + r));
  });
  return `M${noi(M)}${D.join("")}Z`;
};
const tron = (x, y) => `M${x} ${+(y - 1.3333).toFixed(4)}c.7347 0 1.3333.5987 1.3333 1.3333s-.5987 1.3333-1.3333 1.3333-1.3333-.5987-1.3333-1.3333.5987-1.3333 1.3333-1.3333Z`;
// Mảng Fill lúc nghỉ chép đúng file gốc, vẽ ngược chiều với lỗ.
const FILL0 = "M17.6667 2.6667H6.3333c-2.0227 0-3.6667 1.644-3.6667 3.6667V17.6667c0 2.0227 1.644 3.6667 3.6667 3.6667H17.6667c2.0227 0 3.6667-1.644 3.6667-3.6667V6.3333c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
/** cham: [[tên, x, y], ...]; kenhCham: { tên: { tx, ty, s, sx, sy } }; vach: { tren, phai, duoi, trai, lech } độ phồng từng vách; root. Mốc đếm bằng khung 60 Hz. */
export const oMem = (dur, cham, kenhCham, { vach = {}, root }, sai = 0.35, yen = 0.1) => {
  const K = (o) => gon(Object.fromEntries(Object.entries(o).map(([n, m]) => [n, m && k60(m)]))), F = ["tren", "phai", "duoi", "trai", "lech"].map((k) => (vach[k] ? doc("tx", k60(vach[k]), dur) : () => 0));
  const Z = gomNac(dur, (t) => F.map((f) => f(t)), [0, 0, 0, 0, 0], (p, q) => Math.max(...p.map((x, i) => Math.abs(x - q[i]) * (i === 4 ? Math.min(0.5, 0.15 * Math.max(Math.abs(p[1]), Math.abs(p[3]))) : 1))), "v", sai, yen);
  const hien = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, yen1 = `0L 1, 3L 1, 4L 0, ${dur - 7}L 0, ${dur - 6}L 1`;
  // Fill: đĩa nghỉ có lỗ sẵn; lỗ động mở trước khi mảng động hiện.
  const S = spec(dur, {
    ...(root ? { root: { o: "12 12", ...K(root) } } : {}), yen: { o: "12 12", op: yen1 }, hop: { o: "12 12", op: `0L 0, 2L 0, 3L 1, ${dur - 5}L 1, ${dur - 4}L 0` },
    ...Object.fromEntries(cham.map(([n, x, y]) => [n, { o: `${x} ${y}`, op: hien, ...K(kenhCham[n] ?? {}) }])), ...Z.parts,
  }, { tron: true });
  const nac = (f, c, b, r) => gopHinh(f, c, [["vy", oBuou(b, r)], ...Z.nac.map((v, i) => [`v${i}`, oBuou(b, r, v), 1])]), FILL = oBuou(9.3333, 3.6667);
  const bi = (c) => mang("yen", cham.map(([, x, y]) => tron(x, y)).join("") + "M4 4h0ZM20 20h0Z", c) + gopHinh(mang, c, cham.map(([n, x, y]) => [n, tron(x, y), 1]));
  // Lỗ vẽ ngược chiều để thủng theo luật nonzero; mảng động nhiều nấc thì gắn "up" vào hop để bật tắt cùng lúc.
  if (Z.nac.length) for (const k of Object.keys(Z.parts)) S.parts[`f${k}`] = { ...S.parts[k], up: "hop" };
  const dac = Z.nac.length ? gopHinh(mang, 1, [["fvy", FILL, 1], ...Z.nac.map((v, i) => [`fv${i}`, oBuou(9.3333, 3.6667, v), 1])]) : mang("hop", FILL, 1, AN);
  return {
    spec: S,
    ve: {
      outline: nac(net, 1, 8.3333, 2.6667) + bi(2), "outline-duo": mo(0.3, nac(mang, 2, 8.3333, 2.6667)) + nac(net, 1, 8.3333, 2.6667) + bi(1),
      fill: mang("yen", FILL0 + cham.map(([, x, y]) => tron(x, y)).join("")) + khoet(cham.map(([n, x, y]) => den(n, tron(x, y))).join(""), dac), "fill-duo": mo(0.4, nac(mang, 2, 9.3333, 3.6667)) + bi(1),
    },
  };
};
export const BA = [["m", 12, 12], ["t", 7.3333, 12], ["p", 16.6667, 12]];
const R = oMem(950, BA, {
  m: { ty: "6S 1, 8L 1, 16S -4.1, 26L -4.1, 28S -4.5, 32F 1.9, 38S -.5, 46S 0", tx: "15L 0, 19S -1.2, 21L -1.2, 25S 1.2, 28L 1.2, 32F 0", sx: "6S 1.15, 8L 1.15, 13S .92, 17S 1.2, 29L 1.2, 32F 1.25, 38S .95, 46S 1", sy: "6S .85, 8L .85, 13S 1.15, 17S 1.2, 29L 1.2, 32F .8, 38S 1.06, 46S 1" },
  t: { ty: "13L 0, 19S .8, 23L .8, 28S -1.7, 32F 2.1, 38S -1, 45S .2, 52S 0", tx: "15L 0, 19S -.5, 23L -.5, 28S .5, 32F 0, 37S -.5, 45S 0", s: "13L 1, 19S .88, 23L .88, 28S 1.1, 34S 1" },
  p: { ty: "13L 0, 21S .4, 23L .4, 29S -1.7, 32F 2.1, 40S -1, 47S .2, 53S 0", tx: "19L 0, 24S .5, 28S 0, 32F 0, 38S .5, 46S 0", s: "13L 1, 23S .88, 24L .88, 29S 1.1, 34S 1" },
}, { root: { r: "15L 0, 21S -3, 23L -3, 28S 3, 31L 3, 36S -8, 41S 7, 46S -4, 50S 2, 54S 0" } });
export default {
  y: "Ba đứa ngồi ghế: đứa giữa thụp xuống rồi trồi đầu lên ngó trái ngó phải, hai đứa bên rụt lại né, rồi chồm lên lôi nó ngồi phịch xuống, cả cái ô cười lắc nghiêng ngả",
  spec: R.spec, ve: R.ve,
};
