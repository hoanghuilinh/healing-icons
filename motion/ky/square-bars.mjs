import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { netDen } from "./file.mjs";
import { oBo } from "./grid-empty-obj-bottom-left.mjs";
// ===== Tủ ngăn kéo: mỗi vạch là một ngăn. Ngăn thò ra thì hông phải của tủ bị kéo ra theo, ngăn trên kéo góc trên, ngăn dưới kéo góc dưới (ở bản Fill vạch là lỗ, thò hẳn ra ngoài là mất). =====
// Nửa trái đứng yên; hông phải kèm hai góc là một miếng liền trượt và xiên (không có nấc nào); hai thanh ngang trên dưới co giãn nối vào.
const DO = 180 / Math.PI, THANH = 5;
/** ngan: [trên, giữa, dưới], mỗi ngăn một dãy mốc: thò sang phải bao nhiêu. lay: càng lớn hông tủ càng ít nghiêng khi ngăn trên dưới lệch nhau; ngăn giữa còn thò thì hông không lùi vào quá (khe tới vạch giữa từ 1,3). root: kênh cả tủ. Mốc đếm bằng khung 60 Hz. */
export const nganKeo = (dur, ngan, root, lay = 20) => {
  const N = ngan.map(k60), [a, m, b] = N.map((m) => doc("tx", m, dur)), nut = nutCua(...N), giua = (t) => { const v = Math.max((a(t) + b(t)) / 2, m(t) - 0.7); return v < 0 ? v * 0.3 : v; }, doc1 = (t) => (a(t) - b(t)) / lay;
  const dai = (s) => gonMoc((t) => 1 + (giua(t) + s * 8.3333 * doc1(t)) / THANH, dur, 0.006, nut, 1, 4);
  const op = hienDong(dur);
  return spec(dur, {
    root: Object.fromEntries(Object.entries(root).map(([k, m]) => [k, k === "o" ? m : k60(m)])), yen: yenNghi(dur), vo: { o: "12 12", op },
    hong: gon({ op, o: "12 12", tx: gonMoc(giua, dur, 0.02, nut), k: gonMoc((t) => -Math.atan(doc1(t)) * DO, dur, 0.1, nut) }),
    tt: gon({ op, o: "12 12", sx: dai(1) }), td: gon({ op, o: "12 12", sx: dai(-1) }), ...Object.fromEntries(N.map((m, i) => [`n${i}`, { o: "12 12", tx: m }])),
  }, { tron: true });
};
const HANG = [8.3333, 12, 15.6667], so = (n) => +n.toFixed(4);
const VACH = (c) => HANG.map((y, i) => net(`n${i}`, `M7.6667 ${y}H16.3333`, c)).join(""), LO = HANG.map((y, i) => netDen(`n${i}`, `M7.6667 ${y}H16.3333`)).join("");
// Lúc nghỉ là ô liền một nét, các miếng rời chỉ hiện lúc động.
const an = (h) => h.replaceAll("/>", `${AN}/>`);
/** Khung nét 2: nửa trái, hai thanh ngang, hông phải (mấu hẹp hơn .15 chui vào thanh nên không hở sọc). */
const vanh = (c) => net("yen", oBo([3.6667, 3.6667, 20.3333, 20.3333], 2.6667)) + an(mang("vo", "M12 2.6667H6.3333A3.6667 3.6667 0 0 0 2.6667 6.3333V17.6667A3.6667 3.6667 0 0 0 6.3333 21.3333H12V21.1833h.7V19.4833H12V19.3333H6.3333A1.6667 1.6667 0 0 1 4.6667 17.6667V6.3333A1.6667 1.6667 0 0 1 6.3333 4.6667H12V4.5167h.7V2.8167H12Z", c)
  + mang("tt", "M11.7 2.6667h5.6v2h-5.6Z", c) + mang("td", "M11.7 19.3333h5.6v2h-5.6Z", c)
  + mang("hong", "M17 2.6667H17.6667A3.6667 3.6667 0 0 1 21.3333 6.3333V17.6667A3.6667 3.6667 0 0 1 17.6667 21.3333H17V21.1833h-.7V19.4833H17V19.3333H17.6667A1.6667 1.6667 0 0 0 19.3333 17.6667V6.3333A1.6667 1.6667 0 0 0 17.6667 4.6667H17V4.5167h-.7V2.8167H17Z", c));
/** Thân đặc, thu vào d mỗi cạnh: hai miếng giữa chồng sâu lên nhau nên không có đường nối. */
const dac = (c, d = 0) => {
  const t = so(2.6667 + d), p = so(21.3333 - d), r = so(3.6667 - d);
  return mang("yen", oBo([t, t, p, p], r), c) + an(mang("vo", `M12 ${t}H6.3333A${r} ${r} 0 0 0 ${t} 6.3333V17.6667A${r} ${r} 0 0 0 6.3333 ${p}H12V${p - 0.5}H16.5V${t + 0.5}H12Z`, c) + mang("tt", `M11.7 ${t}h5.6v1.5h-5.6Z`, c) + mang("td", `M11.7 ${so(p - 1.5)}h5.6v1.5h-5.6Z`, c)
    + mang("hong", `M17 ${t}H17.6667A${r} ${r} 0 0 1 ${p} 6.3333V17.6667A${r} ${r} 0 0 1 17.6667 ${p}H17V${p - 0.5}H10V${t + 0.5}H17Z`, c));
};
export const VE = {
  outline: vanh() + VACH(2), "outline-duo": mo(0.3, dac(2, 1)) + vanh() + VACH(1),
  fill: khoet(LO, dac()), "fill-duo": mo(0.4, dac(2)) + VACH(1),
};
export default {
  y: "Tủ ngăn kéo: từng ngăn một được rút thò sang phải rồi đóng sập, ngăn trên, ngăn giữa, ngăn dưới, hông tủ bị kéo theo đúng ngăn đang mở, mỗi cú sập xô cả tủ giật sang trái, cú cuối mạnh nhất rồi tủ đứng lại đúng chỗ",
  spec: nganKeo(950, ["3S -.6, 10S 3.2, 12L 3.2, 17F -.6, 22S 0", "9L 0, 11S -.6, 18S 3.2, 20L 3.2, 25F -.6, 30S 0", "17L 0, 19S -.6, 27S 3.2, 29L 3.2, 34F -.9, 40S .2, 46S 0"], {
    o: "12 21.3333", tx: "3S -.3, 10S -.8, 16L -.8, 19S -1.4, 24L -.8, 27S -1.4, 33L -1, 37S -1.5, 46S .3, 53S 0", r: "16L 0, 19S -1.5, 23S 0, 24L 0, 27S -1.5, 31S 0, 33L 0, 37S -2.5, 46S .7, 53S 0",
  }),
  ve: VE,
};
