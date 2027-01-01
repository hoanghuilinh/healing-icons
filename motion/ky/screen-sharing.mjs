import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, nutCua, hienDong, yenNghi } from "./arrow-trend-down.mjs";
const so = (n) => +n.toFixed(4), am = (m) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => -x || 0);
// ===== Dùng chung với screen-sharing-off: mũi tên chéo lên trái. Đầu và đuôi đi riêng theo đường chéo, nét luôn dày 2. =====
const THEM = 4;
/**
 * Bộ phận k0 (thân), k1, k2 (hai cánh). dai: bề dài thân tính theo một trục lúc nghỉ.
 * mui, duoi: đầu, đuôi dời theo đường chéo (mỗi trục; dương là lùi vào trong màn); canh: cánh dài bao nhiêu lần; gap: cánh khép vào thân (độ); up: bộ phận mang cả mũi tên; dx: như ở veTen.
 */
export const tenCheo = (dur, k, dai, { mui, duoi = "1L 0", canh, gap, up }, dx = 0) => {
  const [M, U, C] = [mui, duoi, canh ?? "1L 1"].map((m, i) => doc(i > 1 ? "s" : "tx", m, dur)), op = hienDong(dur), nut = nutCua(mui, duoi), d0 = THEM / (dai + THEM);
  const o = `${so(2.3333 + dx)} ${so(3.6667 + dx)}`, di = { up, tx: mui, ty: mui, op }, c = canh ? gonMoc((t) => (1 - C(t) / 2) / 1.01, dur, 0.008, nutCua(canh), 0, 4) : `0L ${so(0.5 / 1.01)}`;
  return { [k + 0]: gon({ o: `${2.6667 + dx} ${4 + dx}`, ...di, d: gonMoc((t) => (1 - (dai + U(t) - M(t)) / (dai + THEM)) / 1.01, dur, 0.006, nut, 0, 4) ?? `0L ${so(d0 / 1.01)}` }), [k + 1]: gon({ o, ...di, r: am(gap), d: c }), [k + 2]: gon({ o, ...di, r: gap, d: c }) };
};
/** Hình mũi tên lúc động. dx: dời cả hình (Fill Duo nằm lệch vào trong 2,6667). Đoạn gập ở cuối cánh không bao giờ hiện, chỉ nới khung bao cho nét nghiêng khỏi răng cưa. */
export const veTen = (k, dai, c, dx = 0) => {
  const P = (x, y) => `${so(x + dx)} ${so(y + dx)}`, e = 6.6667 + dai + THEM - 4;
  return net(k + 0, `M${P(2.6667, 4)}L${P(e, e + 1.3333)}`, c, AN) + net(k + 1, `M${P(2.3333, 3.6667)}v6h3h-3`, c, AN) + net(k + 2, `M${P(2.3333, 3.6667)}h6v3v-3`, c, AN);
};
/** Nét nghiêng cả cụm: thêm một tấm trong suốt rộng hơn vào cùng nhóm, nới khung bao để Chromium không vẽ mép ngoài cùng thành bậc thang. */
export const netRong = (part, ...D) => `<g data-part="${part}">${D.map((d) => net("x", d).replace('data-part="x" ', "")).join("")}<path fill="currentColor" fill-opacity="0" d="M-2-2H26V26H-2Z"/></g>`;
/** Điểm phụ diện tích 0, cùng việc, cho mảng tô. */
export const RONG = "M-2-2h0ZM26 26h0Z";
export const DE = "M7.6667 21C8.6773 20.68 10.1707 20.3333 12 20.3333 13.06 20.3333 14.588 20.4533 16.3333 21", COT = "M12 17V20.3333";
export const DE2 = "M11 19.3733C9.7694 19.4532 8.548 19.6667 7.3654 20.04 6.8387 20.2133 6.5467 20.7732 6.7134 21.3067 6.8787 21.8267 7.4347 22.12 7.9667 21.9467 10.5787 21.1333 13.42 21.1333 16.032 21.9467 16.132 21.9867 16.2333 22 16.3333 22 16.7573 22 17.152 21.72 17.2867 21.3067 17.4533 20.7733 17.16 20.2135 16.6347 20.04 15.4547 19.6667 14.232 19.4532 13 19.3733V18H11V19.3733Z";
export const TEN2 = "M12.04 11.96 7.4147 7.3333H11C11.552 7.3333 12 6.88 12 6.3333 12 5.7867 11.552 5.3333 11 5.3333H5C4.448 5.3333 4 5.7867 4 6.3333V12.3333C4 12.88 4.448 13.3333 5 13.3333 5.552 13.3333 6 12.88 6 12.3333V8.7467L10.6267 13.3736C10.8213 13.5736 11.0773 13.6668 11.3333 13.6668 11.5893 13.6668 11.8453 13.5737 12.04 13.3736 12.4307 12.9869 12.4307 12.3468 12.04 11.96Z";
// ===== screen-sharing: màn hình là khẩu pháo, mũi tên là viên đạn =====
/** man: kênh của màn (gốc ở đầu cổ); de: kênh của cả máy (gốc ở mép phải chân đế); ten, tenDuo: mốc của mũi tên, riêng cho Fill Duo vì mũi nằm sâu trong màn. */
export const phao = (dur, { man, de = {}, ten, tenDuo }) => spec(dur, { yen: yenNghi(dur), de: { o: "16.3333 21.6667", ...de }, man: { o: "12 17", up: "de", ...man }, ...tenCheo(dur, "t", 7, ten), ...tenCheo(dur, "f", 6, tenDuo, 2.6667) }, { tron: true });
const KHUNG = "M12 3.6667H19C20.4733 3.6667 21.6667 4.8533 21.6667 6.3333V14.3333C21.6667 15.8133 20.4733 17 19 17H5C3.5267 17 2.3333 15.8133 2.3333 14.3333V13.3333", NEN = "M2.6667 6.6667C2.6667 5.2 3.86 4 5.3333 4H18.6667C20.14 4 21.3333 5.2 21.3333 6.6667V14.6667C21.3333 16.1333 20.14 17.3333 18.6667 17.3333H5.3333C3.86 17.3333 2.6667 16.1333 2.6667 14.6667V6.6667Z";
const KHOI = "M19.0133 18C21.0293 17.9867 22.6667 16.3467 22.6667 14.3333V6.3333C22.6667 4.3067 21.0227 2.6667 19 2.6667H5C2.9773 2.6667 1.3333 4.3067 1.3333 6.3333V14.3333C1.3333 16.36 2.9773 18 5 18H19.0133Z";
const may = netRong("man", KHUNG) + netRong("de", DE, COT), ten = (c) => net("yen", "M2.3333 9.6667V3.6667H8.3333", c) + net("yen", "M2.6667 4 9.6667 11", c) + veTen("t", 7, c);
export const VE = { outline: may + ten(2), "outline-duo": mang("man", NEN + RONG, 2, 'opacity=".3"') + may + ten(1), fill: may + ten(2), "fill-duo": mang("man", KHOI + RONG, 2, 'opacity=".4"') + mang("de", DE2 + RONG) + mang("yen", TEN2) + veTen("f", 6, 1, 2.6667) };
const DUR = 950;
export default {
  y: "Màn hình gật đầu lấy đà, mũi tên thụt vào giữa màn thu nhỏ lại, rồi vọt lớn ra góc trống trên trái, sức giật hất màn ngửa sang phải trên cổ chân, gật lại một cái rồi yên",
  spec: phao(DUR, {
    man: { r: "166.667S -7, 216.667L -7, 366.667O 7.5, 450L 7.5, 616.667S -2, 766.667S 0", tx: "216.667L 0, 366.667O -.35, 450L -.35, 616.667S 0" },
    ten: { mui: "166.667S 5.2, 216.667L 5.2, 350O -.95, 466.667L -.95, 633.333S .25, 783.333S 0", duoi: "166.667S 2.6, 233.333L 2.6, 383.333O -1, 466.667L -1, 633.333S .25, 783.333S 0", canh: "166.667S .55, 216.667L .55, 350O 1" },
    tenDuo: { mui: "166.667S 4.6, 216.667L 4.6, 350O -3.5, 466.667L -3.5, 650S .5, 800S 0", duoi: "166.667S 1.8, 233.333L 1.8, 383.333O -2.6, 466.667L -2.6, 650S .5, 800S 0", canh: "166.667S .55, 216.667L .55, 350O 1" },
  }),
  ve: VE,
};
