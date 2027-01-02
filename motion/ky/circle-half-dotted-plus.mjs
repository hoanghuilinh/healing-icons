import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { NGHI, CHAY, tuyen, vach } from "./arrows-opposite-direction-x.mjs";
import { CHAM, CUNG, veCham } from "./circle-half-dotted-check.mjs";
import { k60 } from "./repeat-2.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
// ===== Bóp bình xịt: nửa vòng liền là má bơm cao su, hai đầu cung đứng yên, chỉ bụng cung xẹp vào hay phồng ra; nét luôn dày 2 vì là nửa đĩa ngoài trừ nửa đĩa trong =====
const R = 9.6667, so = (n) => +n.toFixed(4), nhan = (m, k) => m.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${so(v * k)}`);
const N = vach("g", [16.3333, 12], [7.6667, 12], 2), D = vach("h", [12, 16.3333], [12, 7.6667], 2);
const nua = (r, lui = 0) => `M12 ${so(12 - r)}A${r} ${r} 0 0 1 12 ${so(12 + r)}H${12 - lui}V${so(12 - r)}Z`, TRAI = `M12 ${so(12 - R)}A${R} ${R} 0 0 0 12 ${so(12 + R)}H12.5V${so(12 - R)}Z`;
const P = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
/** bom: bụng má bơm dời bao nhiêu (âm là bị bóp vào); xit: bảy chấm phụt ra (dương là sang trái, chấm giữa đi đủ, chấm gần hai đầu đi ít); xoe: chấm toả lên xuống; ngang, cao: mỗi đầu nét ngang, nét dọc của dấu cộng dài thêm; dat: dấu cộng dạt ngang; ca: kênh của cả icon. Mốc theo số khung 60 Hz. */
export const bop = (dur, { bom, xit, xoe, ngang, cao, dat, nen = 0, ca }) => {
  const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k60(m)])), b = k60(bom), x = k60(xit), n = k60(ngang), c = k60(cao), d = k60(dat);
  const X = doc("tx", x, dur);
  return spec(dur, {
    ...(ca ? { root: { o: "12 12", ...K(ca) } } : {}), ...NGHI(dur), ...CHAM.reduce((o, [cx, cy], i) => {
      const g = ((112.5 + 22.5 * i) * Math.PI) / 180;
      return { ...o, [`c${i}`]: P({ o: `${cx} ${cy}`, tx: nhan(x, -(Math.abs(Math.cos(g)) ** 1.1)), ty: xoe && i !== 3 ? nhan(k60(xoe), Math.sin(g)) : undefined }) };
    }, {}),
    vn: { o: "12 12", sx: tuyen(b, 1 / (R + 1), 1) }, vl: { o: "12 12", sx: tuyen(b, 1 / (R - 1), 1) }, vp: { o: "12 12", sx: tuyen(b, 1 / R, 1) }, vm: { o: "12 12", ...CHAY(dur) },
    // Nền nhạt: co theo chấm khi chấm bị hút vào, nhưng không phình theo khi chấm phụt đi xa.
    vt: { o: "12 12", sx: ghi((t) => 1 + Math.min(nen, X(t)) / R, dur) },
    dc: { o: "12 12", ...CHAY(dur) },
    tam: { o: "12 12", tx: d }, ...N.di(dur, { mui: n, duoi: tuyen(n, -1), up: "tam" }), ...D.di(dur, { mui: c, duoi: tuyen(c, -1), up: "tam" }),
  }, { tron: true });
};
const CUNGTO = "m12 1.3333c-.5521 0-1 .4479-1 1s.4479 1 1 1c4.7787 0 8.6667 3.888 8.6667 8.6667s-3.888 8.6667-8.6667 8.6667c-.5521 0-1 .4479-1 1s.4479 1 1 1c5.8815 0 10.6667-4.7852 10.6667-10.6667S17.8815 1.3333 12 1.3333Z", CONGTO = "m11 13v3.3333c0 .5521.4479 1 1 1s1-.4479 1-1v-3.3333h3.3333c.5521 0 1-.4479 1-1s-.4479-1-1-1h-3.3333v-3.3333c0-.5521-.4479-1-1-1s-1 .4479-1 1v3.3333h-3.3333c-.5521 0-1 .4479-1 1s.4479 1 1 1h3.3333Z";
const ma = `<mask id="IDm" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path data-part="vn" fill="#fff" d="${nua(R + 1)}"/><path data-part="vl" fill="#000" d="${nua(R - 1, 4)}"/></mask><g data-lop="" mask="url(#IDm)">${mang("vm", "M-8-8h40v40h-40z", 1, AN)}</g>` + mang("dc", "M11 2.3333a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM11 21.6667a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", 1, AN);
const cung = net("yen", CUNG) + ma, cungTo = mang("yen", CUNGTO) + ma, cham = (c) => veCham(c).join(""), cong = (c) => net("yen", "M7.6667 12H16.3333M12 7.6667V16.3333", c) + N.net(c) + D.net(c), congTo = (c) => mang("yen", CONGTO, c) + N.net(c) + D.net(c);
export const VE = {
  outline: cung + cham(1) + cong(2), "outline-duo": mo(0.3, mang("vt", TRAI, 2), mang("vp", nua(R), 2)) + cung + cham(1) + cong(1),
  fill: cungTo + cham(1) + congTo(2), "fill-duo": cham(2) + cungTo + congTo(1),
};
export default {
  y: "Bóp bình xịt: nửa vòng liền là má bơm căng phồng hít hơi, bảy chấm bị hút vào trong, rồi má bơm bị bóp xẹp lép, dấu cộng bị ép nhỏ nét ngang và dài nét dọc, bảy chấm phụt toé sang trái, buông tay thì bình phồng lại hút chấm về",
  spec: bop(900, {
    bom: "7S .9, 8L .9, 17S -3.2, 26L -3.2, 38S .7, 52S 0", xit: "7S -2, 8L -2, 18O 1.15, 26L 1.15, 39S -.7, 52S 0",
    ngang: "7S .5, 8L .5, 17S -1.7, 26L -1.7, 38S .3, 52S 0", cao: "7S -.5, 8L -.5, 17S .9, 26L .9, 38S -.2, 52S 0", dat: "7S .4, 8L .4, 16S -1.2, 26L -1.2, 38S .2, 52S 0",
  }),
  ve: VE,
};
