import { spec, net, mang, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const KINH = "M18 21a3 3 0 1 0 0-6a3 3 0 1 0 0 6", CAN = "M20.12 20.12L22.3333 22.3333";
const KINHT = "m23.0404,21.6263l-1.6071-1.6071c.3513-.5951.5667-1.2796.5667-2.0192,0-2.2057-1.7943-4-4-4s-4,1.7943-4,4,1.7943,4,4,4c.7396,0,1.4243-.2155,2.0192-.5667l1.6071,1.6071c.1953.1953.4512.2929.7071.2929s.5117-.0976.7071-.2929c.3907-.3907.3907-1.0235,0-1.414Zm-7.0404-3.6263c0-1.1028.8972-2,2-2s2 .8972,2,2c0,.5501-.2235 1.0488-.584,1.4105-.0009.0009-.0023.0013-.0032.0023s-.0012.0023-.0021.0032c-.3619.3607-.8605.584-1.4105.584-1.1028,0-2-.8972-2-2Z";
const TO = "m12,18c0-3.3085,2.6915-6,6-6,1.5423,0,2.936.6009,4,1.5605v-6.2272H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h7.8939c-.9595-1.0639-1.5605-2.4577-1.5605-4Z";
const DUR = 940, T0 = 140, T1 = 575, XA = 6.1333;
// Kính lia trọn một vòng trong lòng tờ lịch: lướt sang trái sát dưới vạch tiêu đề, vòng xuống rồi quét ngược về. Mép kính cách khung 0,5 nên chỉ lùi nhẹ lúc cán ngả.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2; return { tx: -XA * a, ty: -a * (2 + (Math.sin(2 * Math.PI * e) * 4) / 3) }; };
// Tờ lịch trôi theo kính: kính sang trái thì chân tờ lịch đu sang trái, kính quét về thì đu theo về, chậm hơn một nhịp.
const DAY_LICH = { goc: "200L 0, 405S 4.4, 650S -1.7, 830S 0", ngang: "200L 0, 405S -.6, 650S .2, 830S 0" };
const [A, X] = ["goc", "ngang"].map((k) => doc(DAY_LICH[k], DUR));
// Đầu nét đáy tờ lịch rụt lại trước kính, luôn cách vành trên 1 đơn vị, rồi chạy ra theo sau khi kính về.
const D0 = 6, D1 = 11.6764;
const rut = (t) => { const { tx, ty } = tam(t), g = (-A(t) * Math.PI) / 180, x = 18 + tx - 12 - X(t), y = 18 + ty - 4.3333, cx = 12 + x * Math.cos(g) - y * Math.sin(g), dy = 16.6667 - x * Math.sin(g) - y * Math.cos(g), h = 6.3333 ** 2 - dy * dy; return { d: h > 0 ? Math.min(0.99, Math.max(0, D1 - cx + Math.sqrt(h)) / (D1 - D0)) : 0 }; };
const R = "140O -8, 330G 11, 535G -1.5, 575L -1.5, 710G 0", S = "140O .88, 290G 1, 575G 1, 690G .95, 820G 1", [r, s] = [track("r", R, DUR), track("s", S, DUR)];
const lia = khung(DUR, "18 18", undefined, tam), HOC = "M18 12a6 6 0 1 0 0 12a6 6 0 1 0 0-12", lo = (p) => den(p, HOC) + netDen(p, CAN, 6);
// Khoảng hở nằm giữa chỗ khuyết sẵn của tờ lịch và kính, để mép tờ lịch liền một đường.
const giua = (f) => khung(DUR, "18 18", undefined, (t) => { const k = tam(t), a = (A(t) * Math.PI) / 180, x = 6 * Math.cos(a) - 13.6667 * Math.sin(a) - 6 + X(t), y = 6 * Math.sin(a) + 13.6667 * Math.cos(a) - 13.6667; return { r: A(t) + (tai(r, t) - A(t)) * f, tx: x + (k.tx - x) * f, ty: y + (k.ty - y) * f }; });
const ve = lich({ canh: 11.6765, day: D0, to: TO, ho: lo("kinh") + ["g1", "g2", "g3"].map(lo).join("") }, (c, s) => (s === "fill-duo" ? "" : net("day", `M${D0} 21H${D1}`)) + (/fill/.test(s) ? mang("kinh", KINHT, c) : net("kinh", KINH, c) + net("kinh", CAN, c)));
export default {
  y: "Kính lúp lùi ra góc rồi lia một vòng rộng vào lòng tờ lịch, lướt sát dưới vạch tiêu đề rồi quét ngược về, tờ lịch đung đưa trôi theo kính sang trái rồi sang phải, nét đáy rụt lại nhường lối rồi chạy ra theo sau",
  spec: spec(DUR, {
    kinh: { ...lia, r: R, s: S }, g1: giua(0.25), g2: giua(0.5), g3: giua(0.75),
    day: khung(DUR, "12 12", "trang", rut),
    ...treo(DUR, DAY_LICH),
  }, { tron: true }),
  ve,
};
