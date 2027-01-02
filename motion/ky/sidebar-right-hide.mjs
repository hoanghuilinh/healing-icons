import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { VO, KHOI, gon } from "./layout-move-to-bottom.mjs";
import { muiV } from "./sidebar-left-hide.mjs";
// Vách là một đường dài: phần trên đã áp vào mép phải (x = 21,6667), phần dưới còn ở chỗ cũ (x = 15,6667), nối nhau bằng một khúc lượn. Kéo cả đường xuống là vách được miết dần vào mép từ trên xuống; khúc lượn ra khỏi đáy hộp thì dời ngang cả đường là vách thẳng trở về.
// Hết lượt phần trên của đường đang đứng đúng chỗ phần dưới lúc nghỉ, hình trùng khít.
const T = { chop: [11, 12], canh: [[7.6667, 8.6667], [7.6667, 15.3333]], huong: 1 }, Y0 = -6, CAO = 8.5, XA = 29, RAD = Math.PI / 180;
const n4 = (v) => +v.toFixed(4), luon = (e) => `M${n4(21.6667 - e)} -46V${Y0}C${n4(21.6667 - e)} ${Y0 + 3.6} ${n4(15.6667 - e)} ${Y0 + CAO - 3.6} ${n4(15.6667 - e)} ${Y0 + CAO}V66`;
// Điểm trên khúc lượn và hai phần thẳng, tính lúc nghỉ.
const DIEM = [...Array.from({ length: 41 }, (_, i) => { const u = i / 40, v = 1 - u; return [21.6667 * (v ** 3 + 3 * v * v * u) + 15.6667 * (3 * v * u * u + u ** 3), Y0 + 3 * v * v * u * 3.6 + 3 * v * u * u * (CAO - 3.6) + u ** 3 * CAO]; }), ...Array.from({ length: 30 }, (_, i) => [15.6667, Y0 + CAO + 0.5 * (i + 1)])];
/**
 * mui: { tx, ty, cup } mũi V; miet: [từ, tới] lúc mũi miết, khúc lượn đi xuống đúng bằng chỗ mũi ép tới (khe 0,75); chay: mốc khúc lượn đi nốt ra khỏi đáy (giá trị từ 0 tới 1, bắt đầu từ lúc thôi miết);
 * ve: mốc vách dời ngang, -6 là về chỗ; ca: cả hộp.
 */
export const mietVach = (dur, { mui, miet: [t1, t2], chay, ve, ca: { o = "12 12", ...ca } }) => {
  const [X, Y, U] = [mui.tx, mui.ty, mui.cup].map((m) => doc("tx", m, dur)), Q = doc("tx", chay, dur), W = doc("tx", ve, dur);
  const P = (t) => [-1, 1].flatMap((h) => { const r = (45 * -h + h * U(t)) * RAD; return [0, 0.25, 0.5, 0.75, 1].map((k) => [11 + X(t) - 4.714 * k * Math.cos(r), 12 + Y(t) + 4.714 * k * Math.sin(r) * -h * -1]); });
  const ep = (t) => { const p = P(t), ho = (d) => p.every(([x, y]) => DIEM.every(([a, b]) => Math.hypot(x - a, y - b - d) >= 2.75)); if (ho(0)) return 0; let d = 0; while (d < 24 && !ho(d)) d += 0.1; return d; };
  const nho = []; for (let t = 0, m = 0; t <= t2; t += 2) nho.push((m = Math.max(m, t < t1 ? 0 : ep(t))));
  // Khúc lượn nằm sẵn trên nóc, cho đi trước vài chục ms để tới chỗ mũi kịp lúc chạm mà không nhảy.
  for (let i = nho.length - 2; i >= 0; i--) nho[i] = Math.max(nho[i], nho[i + 1] - 0.4);
  const xuong = (t) => { if (t <= t2) { const i = Math.min(nho.length - 1.001, t / 2), j = i | 0; return nho[j] + (nho[j + 1] - nho[j]) * (i - j); } const c = nho.at(-1); return c + (XA - c) * Q(t); };
  const M = muiV(dur, T, mui), khoi = (d, e, c) => khoet(den("vach", `${luon(e)}H-60V-46Z`), mang("hop", d, c)), trong = den("hop", `M-60 -60H84V84H-60Z${KHOI}`, 'fill-rule="evenodd"');
  const v = (c) => khoet(trong, net("vach", luon(0), c), "v") + M.ve((p, d) => net(p, d, c));
  return {
    do: { xuong, X, Y, P },
    spec: spec(dur, { root: { o, ...ca }, ...nhe({ vach: { o: "15.6667 12", tx: ghi(W, dur), ty: ghi(xuong, dur) }, ...M.bp }) }, { tron: true }),
    ve: {
      outline: v(2) + net("hop", VO), "outline-duo": mo(0.3, khoi(VO, 0, 2)) + v(1) + net("hop", VO),
      fill: M.ve((p, d) => net(p, d, 2)) + khoi(VO, 1) + net("hop", VO), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + khoi(KHOI, 1) + M.ve((p, d) => net(p, d)),
    },
  };
};
export default {
  y: "Miết vách vào mép: mũi V ngóc lên lùi lấy đà, ép đầu trên của vách dính vào mép phải rồi miết một đường xuống, vách lượn theo và dán dần vào mép từ trên xuống tới đáy, thanh bên biến mất, giữ một nhịp rồi vách bong ra đẩy mũi V về chỗ",
  ...gon(mietVach(950, {
    mui: { tx: "130S -1.3, 145L -1.3, 400S 7.8, 570L 7.8, 740G -.5, 850S .1, 930S 0", ty: "130S -2, 250L -2, 430S 2, 590L 2, 760S -.2, 880S 0", cup: "145L 0, 250S 8, 400L 8, 470S -3, 570L -3, 730S 2, 860S 0" },
    miet: [145, 430], chay: "430L 0, 510L 1", ve: "570L 0, 740G -6.45, 850S -5.88, 930S -6",
    ca: { tx: "130S -.3, 220S 0, 400S .8, 580L .8, 750S -.3, 890S 0", ty: "250L 0, 470S .8, 580L .8, 750S -.2, 890S 0" },
  })),
};
