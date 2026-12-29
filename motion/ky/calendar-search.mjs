import { spec, net, mang, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const KINH = "M13.5 15.75a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 1 0 0 4.5", CAN = "M15.09 15.09L16.75 16.75";
const KINHT = "m17.2803,16.2197l-1.2053-1.2053c.2635-.4463.425-.9597.425-1.5144,0-1.6543-1.3457-3-3-3s-3,1.3457-3,3,1.3457,3,3,3c.5547,0,1.0682-.1616,1.5144-.425l1.2053,1.2053c.1465.1465.3384.2197.5303.2197s.3838-.0732.5303-.2197c.293-.293.293-.7676,0-1.0605Zm-5.2803-2.7197c0-.8271.6729-1.5,1.5-1.5s1.5.6729,1.5,1.5c0,.4126-.1676.7866-.438,1.0579-.0007.0007-.0017.001-.0024.0017s-.0009.0017-.0016.0024c-.2714.2705-.6454.438-1.0579.438-.8271,0-1.5-.6729-1.5-1.5Z";
const TO = "m9,13.5c0-2.4814,2.0186-4.5,4.5-4.5,1.1567,0,2.202.4507,3,1.1704v-4.6704H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h5.9204c-.7196-.7979-1.1704-1.8433-1.1704-3Z";
const DUR = 940, T0 = 140, T1 = 575, XA = 4.6;
// Kính lia trọn một vòng trong lòng tờ lịch: lướt sang trái sát dưới vạch tiêu đề, vòng xuống rồi quét ngược về. Mép kính cách khung 0,5 nên chỉ lùi nhẹ lúc cán ngả.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2; return { tx: -XA * a, ty: -a * (1.5 + Math.sin(2 * Math.PI * e)) }; };
// Tờ lịch trôi theo kính: kính sang trái thì chân tờ lịch đu sang trái, kính quét về thì đu theo về, chậm hơn một nhịp.
const DAY_LICH = { goc: "200L 0, 405S 4.4, 650S -1.7, 830S 0", ngang: "200L 0, 405S -.45, 650S .15, 830S 0" };
const [A, X] = ["goc", "ngang"].map((k) => doc(DAY_LICH[k], DUR));
// Đầu nét đáy tờ lịch rụt lại trước kính, luôn cách vành trên 1 đơn vị, rồi chạy ra theo sau khi kính về.
const D0 = 4.5, D1 = 8.7573;
const rut = (t) => { const { tx, ty } = tam(t), g = (-A(t) * Math.PI) / 180, x = 13.5 + tx - 9 - X(t), y = 13.5 + ty - 3.25, cx = 9 + x * Math.cos(g) - y * Math.sin(g), dy = 12.5 - x * Math.sin(g) - y * Math.cos(g), h = 4.75 ** 2 - dy * dy; return { d: h > 0 ? Math.min(0.99, Math.max(0, D1 - cx + Math.sqrt(h)) / (D1 - D0)) : 0 }; };
const R = "140O -8, 330G 11, 535G -1.5, 575L -1.5, 710G 0", S = "140O .88, 290G 1, 575G 1, 690G .95, 820G 1", [r, s] = [track("r", R, DUR), track("s", S, DUR)];
const lia = khung(DUR, "13.5 13.5", undefined, tam), HOC = "M13.5 9a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9", lo = (p) => den(p, HOC) + netDen(p, CAN, 4.5);
// Khoảng hở nằm giữa chỗ khuyết sẵn của tờ lịch và kính, để mép tờ lịch liền một đường.
const giua = (f) => khung(DUR, "13.5 13.5", undefined, (t) => { const k = tam(t), a = (A(t) * Math.PI) / 180, x = 4.5 * Math.cos(a) - 10.25 * Math.sin(a) - 4.5 + X(t), y = 4.5 * Math.sin(a) + 10.25 * Math.cos(a) - 10.25; return { r: A(t) + (tai(r, t) - A(t)) * f, tx: x + (k.tx - x) * f, ty: y + (k.ty - y) * f }; });
const ve = lich({ canh: 8.7574, day: D0, to: TO, ho: lo("kinh") + ["g1", "g2", "g3"].map(lo).join("") }, (c, s) => (s === "fill-duo" ? "" : net("day", `M${D0} 15.75H${D1}`)) + (/fill/.test(s) ? mang("kinh", KINHT, c) : net("kinh", KINH, c) + net("kinh", CAN, c)));
export default {
  y: "Kính lúp lùi ra góc rồi lia một vòng rộng vào lòng tờ lịch, lướt sát dưới vạch tiêu đề rồi quét ngược về, tờ lịch đung đưa trôi theo kính sang trái rồi sang phải, nét đáy rụt lại nhường lối rồi chạy ra theo sau",
  spec: spec(DUR, {
    kinh: { ...lia, r: R, s: S }, g1: giua(0.25), g2: giua(0.5), g3: giua(0.75),
    day: khung(DUR, "9 9", "trang", rut),
    ...treo(DUR, DAY_LICH),
  }, { tron: true }),
  ve,
};
