import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { NGHI, CHAY, ten } from "./arrows-opposite-direction-x.mjs";
import { lun } from "./circle-arrow-down.mjs";
import { doc } from "../ky-td/_td.mjs";
// Gốc của NỬA VÒNG có mũi tên (circle-half-arrow-up, -down, -left, -right), nét luôn dày 2. Cách dùng:
//   const N = nuaVong({ h });   h: hướng của ĐỈNH nửa vòng, độ: 270 vòm trên (up), 90 bát dưới, 180 nửa trái, 0 nửa phải. Hai đầu cung nằm trên đường qua tâm.
//   N.net(màu)   các mảnh động (hai bên, mỗi bên một chuỗi khúc cung); nền mờ của Outline Duo là bộ phận `vg`
//   N.di(dur, { cup, dat, xoay, truc, nen })   dãy mốc như mọi track, 0 là nghỉ
//     cup    hai cánh gập quanh đỉnh, độ tổng mỗi bên: dương là khép vào, âm là xoè ra. cup2: riêng bên thứ hai (theo chiều kim đồng hồ từ đỉnh)
//     dat    cả nửa vòng dạt theo h (dương là đi về phía đỉnh chỉ). ngangDat: dạt vuông góc h (theo chiều kim đồng hồ)
//     xoay   cả nửa vòng xoay quanh `truc`, độ. truc: [x, y], mặc định tâm vòng
//     nen    { dat, doc, ngang } cho nền mờ, như lun ở circle-arrow-down.mjs; mặc định dạt theo dat và hẹp lại theo cup
//   khuc (ở nuaVong): các khớp [góc tính từ đỉnh, phần gập]. Mặc định gập gần đỉnh như ô. Muốn cả cung cong đều như cánh cung: khuc: DEU
//   Mũi tên: const A = tenNua(h) là mũi của hình gốc chỉ theo h (up, và các hướng khác khi mũi chỉ về đỉnh); mũi chỉ ngược thì tự dùng ten(...) với toạ độ trong icons/.
//   Giới hạn cup để khe giữa hai đầu cung và ngạnh tên từ 0,8 khi mũi không tiến quá chỗ nghỉ: khớp mặc định 16 (ngạnh cụp 15 độ và mũi lùi 3,2 thì được 24), DEU 24.
//   Mũi tiến 3 thì vòm phải dạt theo (dat), không thì mũi chạm đỉnh cung.
//   Khi không dạt, gập, xoay thì cung trùng khít hình gốc; lúc nghỉ vẫn dùng nét gốc (bộ phận `yen`) nên thêm NGHI(dur) vào spec.
const RAD = Math.PI / 180, so = (v) => +v.toFixed(3);
export const DEU = [[0, 1 / 12], [15, 1 / 6], [30, 1 / 6], [45, 1 / 6], [60, 1 / 6], [75, 1 / 6]];
// Lấy mẫu mỗi khung 60 hình/giây rồi bỏ các mốc nằm trên đường thẳng (sai dưới .004), cho file gọn.
const mau = (dur, f) => {
  const n = Math.round(dur * 0.06), T = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n), K = Object.keys(f(0)), V = T.map(f);
  return Object.fromEntries(K.map((k) => {
    const giu = [0];
    for (let a = 0, b = 2; b <= n; b++) if (T.slice(a + 1, b).some((t, j) => Math.abs(V[a][k] + ((V[b][k] - V[a][k]) * (t - T[a])) / (T[b] - T[a]) - V[a + 1 + j][k]) > 0.004)) { a = b - 1; giu.push(a); }
    return [k, [...giu, n].map((i) => `${+T[i].toFixed(1)}L ${so(V[i][k])}`).join(", ")];
  }));
};
export const nuaVong = ({ h = 270, tam: [x, y] = [12, 12], r = 9.6667, khuc = [[0, 0.3], [12, 0.35], [26, 0.35]] } = {}) => {
  const p = (g) => [x + r * Math.cos(g * RAD), y + r * Math.sin(g * RAD)], P = (g) => p(g).map((v) => +v.toFixed(4)).join(" ");
  const u = [Math.cos(h * RAD), Math.sin(h * RAD)], BEN = [-1, 1];
  return {
    net: (c) => BEN.map((q, j) => khuc.map(([a], i) => {
      const cuoi = i === khuc.length - 1, b = cuoi ? 90 : khuc[i + 1][0] + 3, s = `data-part="n${j + 1}${i}" fill="none" stroke-width="2"`, mu = c === 2 ? 'data-color="color-2" style="stroke:var(--hi-c2,currentColor)"' : 'stroke="currentColor"';
      // Khúc giữa cụt đầu, gối nhau 3 độ (ít hơn thì khớp hở vệt nhạt); chỉ khúc đầu (ở đỉnh) và khúc cuối có đầu tròn.
      return `<path ${s} ${mu} stroke-linecap="${cuoi || !i ? "round" : "butt"}" stroke-linejoin="round" d="M${P(h + q * a)}A${r} ${r} 0 0 ${q > 0 ? 1 : 0} ${P(h + q * b)}" ${AN}/>`;
    }).join("")).join(""),
    di: (dur, { cup = "1L 0", cup2 = cup, dat = "1L 0", ngangDat = "1L 0", xoay = "1L 0", truc = [x, y], nen = {} }) => {
      const C = [cup, cup2].map((m) => doc("x", m, dur)), D = doc("x", dat, dur), N = doc("x", ngangDat, dur), X = doc("x", xoay, dur);
      const quay = ([a, b], [ox, oy], g) => { const c = Math.cos(g * RAD), s = Math.sin(g * RAD); return [ox + (a - ox) * c - (b - oy) * s, oy + (a - ox) * s + (b - oy) * c]; };
      const bp = {};
      BEN.forEach((q, j) => khuc.forEach(([a], i) => {
        const J = p(h + q * a);
        bp[`n${j + 1}${i}`] = { o: J.map((v) => +v.toFixed(4)).join(" "), ...mau(dur, (t) => {
          // Khớp sau đi theo mọi khớp trước nó, rồi cả nửa vòng xoay và dạt.
          let P0 = J, g = 0;
          for (let k = i; k >= 0; k--) { const b = q * khuc[k][1] * C[j](t); if (k < i) P0 = quay(P0, p(h + q * khuc[k][0]), b); g += b; }
          const w = X(t); P0 = quay(P0, truc, w);
          return { tx: P0[0] - J[0] + u[0] * D(t) - u[1] * N(t), ty: P0[1] - J[1] + u[1] * D(t) + u[0] * N(t), r: g + w };
        }), ...CHAY(dur) };
      }));
      const hep = (k) => (m) => m.split(",").map((s) => s.replace(/(\S+)\s*$/, (v) => so(Math.min(0.02, v * k)))).join(",");
      return { ...bp, vg: lun(dur, { h, dat, ngang: hep(-0.0125)(cup), doc: hep(-0.002)(cup), ...nen }, r, [x, y], r) };
    },
  };
};
const xo = (h, a, b) => { const c = Math.round(Math.cos(h * RAD)), s = Math.round(Math.sin(h * RAD)); return [12 + a * c - b * s, 12 + a * s + b * c]; };
export const tenNua = (h, them = 2) => ten("a", xo(h, 4.3333, 0), xo(h, -9.6667, 0), [xo(h, 0, -4.3333), xo(h, 0, 4.3333)], { them, xoe: true });
export const N = nuaVong({ h: 270 });
export const A = tenNua(270);
const CUNG = "m2.3333 12C2.3333 6.6613 6.6613 2.3333 12 2.3333s9.6667 4.328 9.6667 9.6667", TEN = "M16.3333 12 12 7.6667 7.6667 12M12 7.6667v14";
const DIA = "M2.3333 12a9.6667 9.6667 0 1 0 19.3333 0a9.6667 9.6667 0 1 0 -19.3333 0Z";
const TENTO = "m12.7071 6.9596c-.3907-.3907-1.0235-.3907-1.414 0l-4.3333 4.3333c-.3907.3907-.3907 1.0235 0 1.414s1.0235.3907 1.414 0l2.6263-2.6263v11.586c0 .5521.4479 1 1 1s1-.4479 1-1V10.0807l2.6263 2.6263c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929c.3907-.3907.3907-1.0235 0-1.414l-4.3333-4.3333Z";
const CUNGTO = "m12 1.3333C6.1185 1.3333 1.3333 6.1185 1.3333 12c0 .5521.4479 1 1 1s1-.4479 1-1c0-4.7787 3.888-8.6667 8.6667-8.6667s8.6667 3.888 8.6667 8.6667c0 .5521.4479 1 1 1s1-.4479 1-1c0-5.8815-4.7852-10.6667-10.6667-10.6667Z";
export const batO = (dur, { ten: t, vom }) => spec(dur, { ...NGHI(dur), ...N.di(dur, vom), ...A.di(dur, t) }, { tron: true });
export default {
  y: "Như bật ô: mũi tên tụt xuống kéo mái vòm cụp lại ôm lấy mình, rồi chọc thẳng lên đội nóc, mái bung xoè ra hết cỡ, nhấc lên một chút rồi rũ xuống yên chỗ",
  spec: batO(900, {
    ten: {
      mui: "180S -3.2, 200L -3.2, 385S 3.1, 440L 3.1, 640S -.4, 820G 0",
      duoi: "180S -1.15, 200L -1.15, 395S 2.2, 440L 2.2, 640S -.4, 820G 0",
      xoe: "180S -15, 200L -15, 385S -3, 440L 4, 640S 0, 820G 0",
    },
    vom: {
      cup: "180S 17.5, 245L 17.5, 430S -3.5, 470L -3.5, 660S 2, 820G 0",
      dat: "180S -1.7, 250L -1.7, 400S 1, 470L 1, 660S -.25, 820G 0",
    },
  }),
  ve: {
    outline: net("yen", CUNG) + N.net(1) + net("yen", TEN, 2) + A.net(2),
    "outline-duo": mang("vg", DIA, 2, 'opacity=".3"') + net("yen", CUNG) + N.net(1) + net("yen", TEN) + A.net(1),
    fill: mang("yen", CUNGTO) + N.net(1) + mang("yen", TENTO, 2) + A.net(2),
    "fill-duo": mo(0.4, mang("yen", CUNGTO, 2) + N.net(2)) + mang("yen", TENTO) + A.net(1),
  },
};
