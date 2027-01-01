import { spec, net, mang, mo } from "./_dung.mjs";
import { chia } from "./link-2-slash.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { canhCua, khungCua, vienCanh, ruotCanh, CUA } from "./arrow-door-in.mjs";
// ===== Dùng chung với arrow-door-out-3: cửa của arrow-door-in dời 1,3333, đầu khung hở ngắn hơn; h = 1 bản lề bên phải, h = -1 soi gương (bản lề bên trái) =====
const DK = 23.855, so = (n) => +n.toFixed(4);
const X = (h) => (x) => so(h > 0 ? x : 24 - x);
/** Viết path bằng toạ độ tuyệt đối của bản xuôi, soi gương khi h = -1 (chỉ M, L, C, H, V, Z). */
const soi = (h, d) => d.replace(/([MLCHVZ])([^MLCHVZ]*)/g, (_, c, n) => { const v = n.match(/-?[\d.]+/g)?.map(Number) ?? []; return c + (c === "V" ? v : c === "H" ? v.map(X(h)) : v.map((a, i) => (i % 2 ? a : X(h)(a)))).join(" "); });
export const canhO = (h) => ({ ...CUA, x: X(h)(19.6667), nghi: X(h)(14.332) });
const SAI = { tx: 0.012, ty: 0.012, r: 0.06, k: 0.06, d: 0.0004 };
/** Bỏ các mốc mẫu nằm trên đường thẳng nối hai mốc còn lại (sai số dưới SAI, mắt không thấy) và các kênh đứng yên: spec nhẹ đi nhiều, chuyển động không đổi. */
export const gon = (sp) => {
  const loc = (m, e) => { // m: dãy mốc thẳng
    let xa = 0, k = -1; const [a, u] = m[0], [b, v] = m.at(-1);
    for (let i = 1; i < m.length - 1; i++) { const z = Math.abs(m[i][1] - u - ((v - u) * (m[i][0] - a)) / (b - a)); if (z > xa) { xa = z; k = i; } }
    return xa > e ? [...loc(m.slice(0, k + 1), e).slice(0, -1), ...loc(m.slice(k), e)] : [m[0], m.at(-1)];
  };
  const parts = Object.fromEntries(Object.entries(sp.parts).map(([n, p]) => [n, Object.fromEntries(Object.entries(p).flatMap(([k, m]) => {
    if (!Array.isArray(m) || k === "op" || m.length < 9 || m.some((x) => x[2])) return [[k, m]];
    const g = loc(m, SAI[k] ?? 0.0015), yen = /^s/.test(k) ? 1 : 0;
    return g.every((x) => Math.abs(x[1] - yen) < 1e-4) ? [] : [[k, g.map(([t, v]) => [t, +v.toFixed(k === "d" || k[0] === "s" ? 4 : 3), null])]];
  }))]));
  return { ...sp, parts };
};
/** Cả cửa: canh: mốc x của mép cánh; rut: hai đầu khung hở rút lại (đơn vị); dich: dời cả cửa. */
export const cuaO = (dur, h, { canh, rut, dich }) => { const k = khungCua(dur, dich, rut, DK); return { ...canhCua(dur, canhO(h), canh, dich), k1: k, k2: k, nen: khungCua(dur, dich) }; };
/** Bốn style: cửa và mũi tên T. Fill Duo: dải đen ở bản lề lúc động thấp hơn góc khung một chút (khớp đầu nét cánh), góc đầy lúc nghỉ nằm trong `canh`. */
export const veCuaO = (h, T) => {
  const C = canhO(h), Y = soi(h, "M19.3907 3.5307L14.9627 6.276C14.5707 6.5187 14.332 6.948 14.332 7.4093V16.592C14.332 17.0533 14.5707 17.4813 14.9627 17.7253L19.392 20.472");
  const kh = net("k1", chia(soi(h, "M19.6667 12V4.3333C19.6667 3.5973 19.0693 3 18.3333 3H9.6667C8.9307 3 8.3333 3.5973 8.3333 4.3333V7.6667"))) + net("k2", chia(soi(h, "M19.6667 12V19.6667C19.6667 20.4027 19.0693 21 18.3333 21H9.6667C8.9307 21 8.3333 20.4027 8.3333 19.6667V16.3333")));
  const vien = vienCanh(C, Y), ruot = (c) => ruotCanh(C, c);
  return {
    outline: kh + vien + veTen(T, 2),
    "outline-duo": mo(0.3, ruot(2)) + vien + kh + veTen(T, 1),
    fill: ruot(1) + vien + kh + veTen(T, 2),
    "fill-duo": mang("nen", soi(h, "M18.3333 22H9.6667C8.3803 22 7.3333 20.9531 7.3333 19.6667V4.3333C7.3333 3.0469 8.3803 2 9.6667 2H18.3333C19.6197 2 20.6667 3.0469 20.6667 4.3333V19.6667C20.6667 20.9531 19.6197 22 18.3333 22Z"), 2, 'opacity="0.4"')
      + mang("nen", soi(h, "M19.3 2.64L19.9 2.6041C20.3882 3.0464 20.6667 3.6746 20.6667 4.3333V19.6667C20.6667 20.3254 20.3882 20.9536 19.9 21.3959L19.3 21.36Z")) + ruot(1)
      + vien.replace(net("canh", Y), mang("canh", soi(h, "M13.332 7.4095V16.5917C13.332 17.4036 13.7435 18.1445 14.4348 18.5748L19.4653 21.694C20.1781 21.2943 20.6665 20.5404 20.6665 19.6667V4.3333C20.6665 3.4603 20.1785 2.7064 19.4664 2.3067L14.4348 5.4259C13.7447 5.8543 13.332 6.5956 13.332 7.4095Z"))) + veTen(T, 1),
  };
};
// ===== arrow-door-out =====
export const TEN = { chop: [1, 12], canh: [[4.6667, 8.3333], [4.6667, 15.6667]], duoi: [9, 12] };
const DUR = 900;
export default {
  y: "Cánh cửa khép dồn lại ép mũi tên co ngắn như nút chai nén trong cổ cửa, rồi cửa bật tung ra, mũi tên phụt vọt khỏi khung, cả cửa giật lùi vì sức bật, rồi đuôi dài lại và cửa chao về chỗ",
  spec: gon(spec(DUR, {
    ...tenKeo(DUR, TEN, { mui: "180S -2.6, 228L -2.6, 330F -.5, 370O -.13, 470L -.13, 660G -.5, 800G 0", duoi: "180S -.6, 236L -.6, 365F 2.4, 415O 3.3, 470L 3.3, 670G -.3, 810G 0", cup: "100S 12, 250L 12, 350S 0" }),
    ...cuaO(DUR, 1, { canh: "180S 12.9, 205L 12.9, 320O 16.8, 440L 16.8, 630G 13.3, 780G 14.332", rut: "80S 1.5, 310L 1.5, 400S 0", dich: { tx: "180S -.5, 225L -.5, 335O 1.6, 450L 1.6, 650G -.2, 800G 0" } }),
  }, { tron: true })),
  ve: veCuaO(1, TEN),
};
