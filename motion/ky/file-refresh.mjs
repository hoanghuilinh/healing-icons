import { spec, net, den } from "./_dung.mjs";
import { gap, khung, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
/** Trang giấy ở bốn style cho icon có dấu ở góc dưới phải. mep: [y đầu nét phải, x đầu nét đáy]; dai: chỗ dòng chữ dưới dừng ở [hai bản Outline, Fill, Fill Duo];
 * ho: khoảng hở quanh dấu, vẽ hai lần: một lần đi theo dấu, một lần nằm yên trên trang và hẹp hơn 0,12 (dấu nhấc đi không để lộ mẩu trang vốn khuyết, mà mép lúc nghỉ không bị vẽ chồng); chu2: bộ phận mang dòng chữ dưới; goc: mẩu khuyết riêng của nền Outline Duo. */
export const trangCo = ({ mep: [a, b], dai: [d, dT, dD], ho, chu2 = "than", goc = "" }) => {
  const VIEN = `M15.25 ${a}V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H${b}`;
  const L1 = "M5.75 6.75H7.75", L2 = (x) => `M5.75 9.75H${x}`, net4 = netGoc(1) + net("than", VIEN) + net("than", L1) + net(chu2, L2(d));
  return {
    outline: net4, "outline-duo": nenDuo(ho + (goc && den("than", goc))) + net4,
    fill: trangTo(ho + netDen("than", L1) + netDen(chu2, L2(dT))), "fill-duo": trangDuo(ho) + net("than", L1) + net(chu2, L2(dD)),
  };
};

// Dấu làm mới dùng chung cho các họ (folder-refresh, user-refresh...): vòng cung bán kính 2,75 tâm (x, y) và mũi tên góc vuông; ở cả bốn style hình như nhau.
export const CUNG = (x, y) => `M${x + 2} ${y + 1.887}c-.501 .531-1.212 .863-2 .863c-1.519 0-2.75-1.231-2.75-2.75s1.231-2.75 2.75-2.75c1.166 0 2.162 .726 2.563 1.75`;
export const MUI = (x, y) => `M${x + 0.25} ${y - 0.75}h2.5v-2.5`;
export const veLai = (x, y, c) => net("lai", CUNG(x, y), c) + net("lai", MUI(x, y), c);
/** Khoảng hở 1,5 quanh dấu; bot: hẹp lại bao nhiêu. */
export const hoLai = (x, y, part = "lai", bot = 0) => den(part, `M${x} ${y - 5 + bot}a${5 - bot} ${5 - bot} 0 1 0 0 ${10 - 2 * bot}a${5 - bot} ${5 - bot} 0 1 0 0-${10 - 2 * bot}`) + netDen(part, MUI(x, y), 4.5 - 2 * bot);
/** Dấu lùi `da` độ và thu lại lấy đà, quay trọn vòng tới lúc T (quá 12 độ), nảy to rồi khớp lại.
 * Tốc độ gần đều nên không khung nào quay quá 20 độ. Mũi tên thò xa hơn vòng cung, nên lúc nó quét qua mép phải và mép đáy khung thì dấu nép vào trong vừa đủ. */
export const quayLai = (dur, x, y, T = 545, { da = 22, dau = 150 } = {}) => {
  const em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u), H = 0.16;
  const deu = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - ((1 - u) * (1 - u)) / (2 * H) : u - H / 2) / (1 - H);
  const chay = (moc) => (t) => { const i = moc.findIndex((m) => t <= m[0]); if (i < 0) return moc.at(-1)[1]; if (!i) return moc[0][1]; const [a, u] = moc[i - 1], [b, v, e = muot] = moc[i]; return u + (v - u) * e((t - a) / (b - a)); };
  const r = chay([[0, 0], [dau - 15, -da, em], [dau, -da], [T, 372, deu], [T + 125, 357.5], [T + 235, 360]]);
  const s = chay([[0, 1], [dau - 15, 0.86, em], [T - 85, 0.86], [T + 25, 1.07], [T + 45, 1.07], [T + 150, 0.98], [T + 235, 1]]);
  // Dấu phải lùi vào bao nhiêu để cả vòng cung lẫn mũi tên còn trong khung (17,88), lấy mức lớn nhất quanh thời điểm đó rồi làm mượt.
  const can = (t, truc) => { const g = r(t) / 180 * Math.PI, c = Math.cos(g), k = Math.sin(g), xa = ([a, b]) => (truc ? a * k + b * c : a * c - b * k); return Math.max(0.1, (truc ? y : x) + s(t) * (Math.max(2.75, xa([2.75, -3.25]), xa([2.75, -0.75])) + 0.75) - 17.88); };
  const cua = (f, w, gop) => (t) => gop(Array.from({ length: 13 }, (_, i) => f(Math.min(dur, Math.max(0, t + ((i - 6) / 6) * w)))));
  const nep = (truc) => { const m = cua(cua((t) => can(t, truc), 45, (v) => Math.max(...v)), 45, (v) => v.reduce((a, b) => a + b) / 13); return (t) => (t < 1 || t > dur - 1.5 ? 0 : -m(t)); };
  const nx = nep(0), ny = nep(1);
  return khung(dur, `${x} ${y}`, undefined, (t) => ({ r: r(t), s: s(t), tx: nx(t), ty: ny(t) }), [0.9, 2, dur - 2, dur - 1]);
};

const DUR = 880, T = 545;
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn trang giấy ngả theo, góc giấy gập bị gió hất hé lên, mũi tên khớp lại thì trang bật về",
  spec: spec(DUR, {
    than: { o: "9 17", r: "225L 0, 400O -5.2, 550L -5.6, 690G 1.2, 830G 0", tx: "225L 0, 400O -.3, 550L -.35, 690G 0" },
    ...gap(DUR, "240L 1, 420O .46, 550L .44, 700G 1.08, 830G 1"),
    lai: quayLai(DUR, 14.5, 14.5, T),
    // Dòng chữ dưới rụt lại một chút để không dính khoảng hở quanh dấu.
    chu2: { o: "5.75 9.75", up: "than", d: "225L 0, 330O .18, 575L .18, 700G 0" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(trangCo({ mep: [8.8186, 9.0244], dai: [10.25, 10.25, 10.25], chu2: "chu2", ho: hoLai(14.5, 14.5) + hoLai(14.5, 14.5, "than", 0.12) })).map(([s, h]) => [s, h + veLai(14.5, 14.5, /duo/.test(s) ? 1 : 2)])),
};
