import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { canh, doi, DIA } from "./arrow-rotate-anticlockwise-check.mjs";
import { cungGoc, O_DUT, DUOI, MUI } from "./arrow-dashed-rotate-anticlockwise.mjs";
// Đoàn tàu trên đường ray tròn: cung có mũi là đầu tàu (không đổi độ dài), bốn nét đứt là bốn toa nối sau đuôi. Mỗi mối nối j có độ dồn riêng: khe hẹp lại và toa ngắn lại quanh đường ray,
// khe nhìn thấy không dưới 0,7. Khác arrow-dashed-rotate-anticlockwise (nét đứt đứng tại ô, rút trước mũi, rải sau đuôi): ở đây toa chạy cả vòng cùng đầu tàu.
const O = "12 12", RAD = Math.PI / 180;
/** Bốn toa kể từ đuôi đầu tàu: [đầu xa, đầu gần đuôi] theo góc của O_DUT, rồi khe tới toa trước. */
const TOA = O_DUT.slice(0, 4).reverse().map(([a, b], i, m) => ({ a, b, dai: a - b, khe: b - (i ? m[i - 1][0] : DUOI - 360) }));
const KHE = 0.24, NGAN = 0.28;
/** cuoi: góc đi tới của toa cuối; don: bốn dãy mốc 0 (giãn như lúc nghỉ) tới 1 (dồn chặt), từ toa sát đuôi trở đi; vang: bốn dãy mốc toa văng ra khỏi đường ray (đơn vị, tới 2 thì nền tròn vẫn phồng kịp mà không lòi ra ngoài đầu tàu); s: cỡ cả vòng; canh: hai cánh mũi ngắn đi; het: lúc đổi về hình nghỉ. */
export const doanTau = (dur, { cuoi, don, vang, s, canh: c, het, root }) => {
  const C = doc("tx", cuoi, dur), B = don.map((m) => doc("tx", m, dur)), V = vang?.map((m) => doc("tx", m, dur)), op = doi(het), S = doc("s", s, dur);
  const hut = (t, n) => TOA.slice(0, n).reduce((x, e, j) => x + B[j](t) * (KHE * e.khe + NGAN * e.dai), 0), dau = (t) => C(t) - hut(t, 4);
  const toa = (j) => { const { a, b, khe } = TOA[j]; return [`toa${j}`, { ...khung(dur, O, undefined, (t) => {
    const lui = hut(t, j) + B[j](t) * KHE * khe, r = dau(t) + lui, g = (180 - (a + b) / 2 + r) * RAD, v = V ? V[j](t) : 0;
    return { tx: v * Math.cos(g), ty: v * Math.sin(g), r, d: (-B[j](t) * NGAN) / 1.01 };
  }), s, op: op.dong }]; };
  const quay = khung(dur, O, undefined, (t) => ({ r: dau(t) }));
  return spec(dur, { ...(root ? { root: { o: O, ...root } } : {}), nen: V ? khung(dur, O, undefined, (t) => ({ s: S(t) * (1 + Math.max(0, ...V.map((v) => v(t) - 0.95)) / 9.6667) })) : { o: O, s }, yen: { o: O, s, op: op.yen }, cung: { ...quay, s, op: op.dong }, canh: { ...quay, s, d: c, op: op.dong }, ...Object.fromEntries([0, 1, 2, 3].map(toa)) }, { tron: true });
};
const DAU = "M21.504 4.4067L20.96 8.3333L17.0347 7.7907", DUR = 1000;
const DUT = ["M20.668 16.2813c.5533-1.1173.8947-2.348.9787-3.6373", "M15.02 21.184c1.248-.4093 2.3733-1.06 3.328-1.8933", "M4.6947 18.332c-.8173-.9413-1.4587-2.0467-1.8653-3.272", "M11.3987 21.6493c-1.3107-.08-2.564-.4267-3.6987-.9907"];
const TO = "M19.1067 7.0667 17.1707 6.7987C16.632 6.7293 16.1187 7.1053 16.0427 7.6533 15.9667 8.2 16.3493 8.7053 16.8973 8.7813L20.8227 9.324C20.868 9.3293 20.9147 9.3333 20.9613 9.3333 21.452 9.3333 21.88 8.972 21.9507 8.4707L22.4947 4.544C22.5707 3.9973 22.1893 3.492 21.64 3.416 21.108 3.3413 20.5893 3.7213 20.512 4.2693L20.3547 5.4067C18.3587 2.884 15.3027 1.3333 11.9987 1.3333 6.424 1.3333 1.7507 5.6853 1.3613 11.2413 1.3227 11.792 1.7373 12.2707 2.288 12.3093 2.312 12.3107 2.336 12.312 2.36 12.312 2.88 12.312 3.32 11.9093 3.356 11.3827 3.6733 6.8693 7.4707 3.3333 12 3.3333 14.8653 3.3333 17.504 4.7667 19.1067 7.0667Z";
export default {
  y: "Đầu tàu mang mũi tên lùi lại húc các nét đứt dồn khít vào nhau như toa tàu, rồi kéo vọt đi, từng toa bị giật căng theo sau nhau chạy trọn một vòng, tới ga đầu tàu dừng thì các toa dồn lên rồi giãn về chỗ",
  spec: doanTau(DUR, {
    cuoi: "235L 0, 722S 378, 890G 360",
    don: ["120O 1, 215L 1, 330G 0, 625L 0, 718S .4, 850G 0", "35L 0, 145O 1, 245L 1, 360G 0, 635L 0, 728S .4, 860G 0", "65L 0, 170O 1, 275L 1, 390G 0, 645L 0, 738S .4, 875G 0", "95L 0, 195O 1, 305L 1, 420G 0, 655L 0, 748S .4, 890G 0"],
    s: "140O .95, 660L .95, 820G 1", canh: "140O .24, 670L .24, 820O 0", het: 940,
  }),
  ve: (() => {
    const toa = (c) => DUT.map((d) => net("yen", d, c)).join("") + TOA.map(({ a, b }, j) => net(`toa${j}`, cungGoc(a, b, 1), c, AN)).join(""), ten = (yen) => yen + net("cung", cungGoc(DUOI, MUI, 1), 1, AN) + canh(DAU, 1), ro = net("yen", "M2.3573 11.312c.3533-5.0173 4.5347-8.9787 9.6427-8.9787 4.0413 0 7.5027 2.48 8.9467 6") + net("yen", DAU);
    return { outline: toa(2) + ten(ro), "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + toa(1) + ten(ro), fill: toa(2) + ten(mang("yen", TO)), "fill-duo": mo(0.4, toa(2)) + ten(mang("yen", TO)) };
  })(),
};
