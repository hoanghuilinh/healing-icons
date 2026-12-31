import { spec, net, mang, khoet, den, AN, track } from "./_dung.mjs";
import { tach } from "../ky-td/_td.mjs";
import { khung, tai } from "./file.mjs";
const hop = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1-${r} ${r}H${x + r}a${r} ${r} 0 0 1-${r}-${r}V${y + r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
const VIEN = hop(5, 2.3333, 14, 19.3333, 2.6667), KHOI = hop(4, 1.3333, 16, 21.3333, 3.6667), LONG = hop(6, 3.3333, 12, 17.3333, 1.6667);
const DAU = "m12 13.3333c1.1045 0 2-.8955 2-2s-.8955-2-2-2-2 .8955-2 2 .8955 2 2 2Z", VAI = "m15.1763 18.6667c.7637 0 1.2969-.8101.9452-1.488-.774-1.4917-2.3233-2.512-4.1215-2.512s-3.3473 1.0203-4.1215 2.512c-.3517.6779.1815 1.488.9452 1.488h6.3525Z";
const KHE = "M9 6.3333H15", KHET = "m15 7.3333h-6c-.5521 0-1-.4479-1-1s.4479-1 1-1h6c.5521 0 1 .4479 1 1s-.4479 1-1 1Z";
export const DUR = 900;
/** Thẻ xoay quanh trục dọc nhìn nghiêng: goc là góc xoay (độ), xien là độ xô mép (thẻ xoay thì một mép cao một mép thấp), s, r, tx, ty chung. Lòng thẻ hẹp lại nhanh hơn vỏ để viền luôn dày 2, chữ và ảnh hẹp theo một phần (hep, 1 là hẹp hẳn theo lòng) để không chạm viền. */
export const lat = ({ goc, s, r, tx, ty, xien, hep = 0.78, chi }) => {
  const T = { goc: track("r", goc, DUR), s: track("s", s, DUR), r: track("r", r, DUR), tx: track("tx", tx, DUR), ty: track("ty", ty, DUR) }, v = (k, t) => tai(T[k], t);
  const lon = (t) => { const c = Math.cos(v("goc", t) * Math.PI / 180); return (8 * c - 2 / v("s", t)) / (6 * c); };
  const the = (long) => khung(DUR, "12 12", undefined, (t) => {
    const g = v("goc", t) * Math.PI / 180, c = Math.cos(g), a = v("r", t) * Math.PI / 180, S = v("s", t), m = xien * Math.sin(g);
    const x = tach(S * (Math.cos(a) * c - Math.sin(a) * m), S * (Math.sin(a) * c + Math.cos(a) * m), -S * Math.sin(a), S * Math.cos(a));
    if (long) { x.sx *= lon(t); x.sy *= (10.6667 - 2 / S) / 8.6667; }
    return { tx: v("tx", t), ty: v("ty", t), ...x };
  });
  const DONG = `0L 0, 1L 1, ${DUR - 3}L 1, ${DUR - 2}L 0`, NGHI = `0L 1, 1L 0, ${DUR - 3}L 0, ${DUR - 2}L 1`;
  return spec(DUR, { the: the(), vo: { ...the(), op: DONG }, long: the(true), yen: { ...the(), op: NGHI }, ...Object.fromEntries(Object.entries(chi).map(([k, m]) => { const x = track("tx", m, DUR); return [k, khung(DUR, "12 12", "the", (t) => ({ tx: tai(x, t), sx: Math.min(1, 1 - (1 - lon(t)) * hep) }))]; })) }, { tron: true });
};
const nguoi = (c) => mang("dau", DAU, c) + mang("vai", VAI, c), vo = net("yen", VIEN) + khoet(den("long", LONG), mang("vo", KHOI, 1, AN), "v");
export default {
  y: "Thẻ hội viên xoay nghiêng ra sau quanh trục dọc, rồi quay phắt mặt lại chìa thẳng ra trước cho xem, ảnh và dòng tên trong thẻ trượt trễ theo, thẻ khựng một nhịp rồi về chỗ",
  spec: lat({
    goc: "110O 16, 300G -44, 330L -44, 540O 10, 610L 10, 780G 0", xien: 0.15, hep: 0.95,
    s: "110O .97, 300G .9, 335L .9, 530O 1.045, 610L 1.045, 780G 1", r: "110O 1, 300G -5, 335L -5, 540O 2, 610L 2, 780G 0", tx: "110O 0, 300G -1.6, 335L -1.6, 530O .9, 610L .9, 780G 0", ty: "300G .3, 335L .3, 530O 0",
    chi: { dau: "110O .3, 300G -.7, 350L -.7, 560O .9, 630L .9, 820G 0", vai: "110O .2, 300G 0, 350L 0, 560O .5, 630L .5, 820G 0", khe: "110O .3, 310G 0, 360L 0, 575O .9, 640L .9, 840G 0" },
  }),
  ve: {
    outline: vo + net("khe", KHE) + nguoi(2),
    "outline-duo": mang("the", VIEN, 2, 'opacity=".3"') + vo + net("khe", KHE) + nguoi(1),
    fill: khoet(den("khe", KHET) + den("dau", DAU) + den("vai", VAI), mang("the", KHOI)),
    "fill-duo": mang("the", KHOI, 2, 'opacity=".4"') + mang("khe", KHET) + nguoi(1),
  },
};
