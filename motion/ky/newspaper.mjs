import { spec, net, mang, mo, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// Mặt báo gập quanh nếp trái (x = 6,3333): cạnh đứng chỉ dịch, cạnh ngang xoay và co dọc theo chính nó, nên nét không đổi độ dày.
const X0 = 6.3333, RONG = 15.3333, DO = 180 / Math.PI, A = [10.3333, 17.6667], CAO = 4.6667;
/** mo_: bề ngang mặt báo (1 là mở phẳng); len: mép phải nhấc lên bao nhiêu đơn vị; anh: chiều cao khung ảnh (0 là xẹp thành một dòng); chu: phần giấu đi của dòng chữ; gay: tờ sau ngả quanh đáy; root: cả tờ báo. */
export const bao = (dur, { mo: m, len, anh, chu, gay, root }) => {
  const C = track("s", m, dur), L = track("ty", len, dur), H = track("s", anh, dur), D = track("d", chu, dur);
  const px = (x, t) => X0 + (x - X0) * tai(C, t) - x, py = (x, t) => (-(x - X0) / RONG) * tai(L, t);
  const dung = (x, y, them) => khung(dur, `${x} ${y}`, undefined, (t) => ({ tx: px(x, t), ty: py(x, t) + (them ? them(t) : 0) }));
  // Cạnh ngang từ x tới x2 (đầu phải đi theo hoành độ theo): ngắn lại bằng nét đứt chứ không co, nên hai đầu tròn luôn tròn.
  const ngang = (x, x2, y, { them = () => 0, con = () => 1, theo = x2 } = {}) => khung(dur, `${x} ${y}`, undefined, (t) => {
    const u = x2 + px(theo, t) - x - px(x, t), v = py(theo, t) - py(x, t), k = (Math.hypot(u, v) / (x2 - x)) * con(t);
    return { tx: px(x, t), ty: py(x, t) + them(t), r: Math.atan2(v, u) * DO, sx: Math.max(1, k), d: Math.max(0, 1 - k) / 1.01 };
  });
  // Ảnh xẹp gần thành vạch thì mảng trong lòng tắt hẳn trong 1 ms, không thò gai ở đầu vạch.
  const qua = Array.from({ length: dur - 1 }, (_, t) => t + 1).filter((t) => tai(H, t) > 0.2 !== tai(H, t - 1) > 0.2).flatMap((t) => [t - 1, t]);
  // Mảng từ xa (rộng w), hai mép đi theo hai cạnh đứng của nét; mep: mảng rộng hơn tâm nét bao nhiêu.
  const tam = (xa, xb, y, mep, h) => khung(dur, `${xa - mep} ${y}`, undefined, (t) => {
    const w = xb - xa + 2 * mep, c = (xb - xa + px(xb, t) - px(xa, t) + 2 * mep) / w, e = (py(xb, t) - py(xa, t)) / w, sx = Math.hypot(c, e), r = Math.atan2(e, c) * DO;
    return { tx: px(xa, t), ty: py(xa, t), r, k: r, sx, sy: (c * (h ? Math.max(0.01, tai(H, t)) : 1)) / sx, ...(h ? { op: +(tai(H, t) > 0.2) } : {}) };
  }, h ? qua : []);
  const xuong = (t) => (tai(H, t) - 1) * CAO;
  // Hai cạnh đứng của ảnh: "al", "ar" treo ở cạnh trên, "bl", "br" đi theo cạnh dưới khi ảnh mở quá đà; rút bằng nét đứt nên bốn góc luôn tròn.
  const canhAnh = (x, duoi) => khung(dur, `${x} 7.6667`, undefined, (t) => ({ tx: px(x, t), ty: py(x, t) + (duoi ? Math.max(0, xuong(t)) : 0), d: Math.max(0, 1 - tai(H, t)) / 1.01 }));
  return {
    ...(root ? { root } : {}), gay: { o: "4.3333 20.3333", r: gay },
    tren: ngang(X0, X0 + RONG, 3.6667), phai: dung(21.6667, 11), day: ngang(X0, 19.6667, 20.3333, { theo: 21.6667 }), nen: tam(X0, X0 + RONG, 12, 0), trang: tam(X0, X0 + RONG, 12, 1),
    at: ngang(...A, 7.6667), ad: ngang(...A, 12.3333, { them: xuong }), al: canhAnh(A[0]), ar: canhAnh(A[1]), bl: canhAnh(A[0], true), br: canhAnh(A[1], true), am: tam(...A, 7.6667, 0, true), chu: ngang(...A, 16.3333, { con: (t) => 1 - tai(D, t) }),
  };
};
const VIEN = [["yen", "M6.3333 3.6667V18.3333C6.3333 19.4373 5.4373 20.3333 4.3333 20.3333H6.3333"], ["gay", "M4.3333 20.3333C3.2293 20.3333 2.3333 19.4373 2.3333 18.3333V9"], ["tren", "M6.3333 3.6667H21.6667"], ["phai", "M21.6667 3.6667V18.3333C21.6667 19.4373 20.7707 20.3333 19.6667 20.3333"], ["day", "M6.3333 20.3333H19.6667"]];
const ANH = [["at", "M10.3333 7.6667H17.6667"], ["ad", "M10.3333 12.3333H17.6667"], ["al", "M10.3333 7.6667V12.3333"], ["ar", "M17.6667 7.6667V12.3333"], ["bl", "M10.3333 7.6667V12.3333"], ["br", "M17.6667 7.6667V12.3333"]], TRONG = "M10.3333 7.6667H17.6667V12.3333H10.3333Z", CHU = "M10.3333 16.3333H17.6667";
const NEN = "M6.3333 3.6667H21.6667V18.3333C21.6667 19.4373 20.7707 20.3333 19.6667 20.3333H6.3333Z", TRANG = "M6.3333 2.6667H21.6667C22.2187 2.6667 22.6667 3.1147 22.6667 3.6667V18.3333C22.6667 19.988 21.3213 21.3333 19.6667 21.3333H5.3333V3.6667C5.3333 3.1147 5.7813 2.6667 6.3333 2.6667Z";
const ve = (l, f, c) => l.map(([p, d]) => f(p, d, c)).join(""), anhTo = (f, g) => ve(ANH, f, 1) + g("am", TRONG) + f("chu", CHU, 1);
export default {
  y: "Mặt báo gập nửa chừng quanh nếp trái, ảnh xẹp thành một vạch và dòng chữ thụt lại, rồi mặt báo mở phập ra hích tờ sau ngả đi, khung ảnh thả xuống mở ra, dòng chữ chạy vụt theo",
  spec: spec(920, bao(920, {
    mo: "190S .62, 230L .62, 400O 1.02, 620G 1, 920L 1", len: "190S 1.5, 230L 1.5, 410O -1.2, 460L -1.2, 640G .3, 790G 0",
    anh: "40L 1, 170S 0, 340L 0, 480O 1.12, 520L 1.12, 670G .95, 800G 1", chu: "170S .65, 420L .65, 560O 0", gay: "190S 2, 250L 2, 420O -5, 460L -5, 650G 1, 800G 0",
  }), { tron: true }),
  ve: {
    outline: ve(VIEN, net, 1) + ve(ANH, net, 2) + net("chu", CHU, 2),
    "outline-duo": khoet(den("am", TRONG), mang("nen", NEN, 2, 'opacity=".3"'), "n") + ve(VIEN, net, 1) + ve(ANH, net, 1) + net("chu", CHU),
    fill: net("gay", VIEN[1][1]) + mang("yen", "M5.3333 17V18.3333C5.3333 18.8853 4.8853 19.3333 4.3333 19.3333V21.3333H5.9V17Z") + khoet(anhTo((p, d) => netDen(p, d), den), mang("trang", TRANG)),
    "fill-duo": mo(0.4, mang("gay", "M1.3333 18.3333V8C1.3333 7.4477 1.7811 7 2.3333 7H3.3302V18.4155C3.3302 18.9677 3.778 19.4155 4.3302 19.4155V21.3333C2.6771 21.3333 1.3333 19.9896 1.3333 18.3333Z", 2), mang("yen", "M3.3712 20.3744a.959.959 0 1 1 1.918 0a.959.959 0 1 1-1.918 0ZM4.3302 19.4155C4.8825 19.4155 5.3302 18.9677 5.3302 18.4155V17H5.9V21.3333H4.2V19.4Z", 2), mang("trang", TRANG, 2)) + anhTo(net, mang),
  },
};
