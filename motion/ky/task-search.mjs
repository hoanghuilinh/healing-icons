import { spec, net, mang, khoet, den } from "./_dung.mjs";
const KHUNG = "m10.556,3.6667h-4.2227c-1.4728,0-2.6667,1.194-2.6667,2.6667v11.3333c0,1.4727 1.1939,2.6667,2.6667,2.6667h11.3333c1.4728,0,2.6667-1.194,2.6667-2.6667v-4.2421";
const NEN = "m19.4196,11.7843l-.5393-.6619c-.5065.1393-1.0273.2109-1.5469.2109-3.3085,0-6-2.6915-6-6,0-.4865.0765-.9521.1923-1.4028l-.4041-.2639h-4.7883c-1.4733,0-2.6667,1.1999-2.6667,2.6667v11.3333c0,1.4668 1.1933,2.6667,2.6667,2.6667h11.3333c1.4733,0,2.6667-1.1999,2.6667-2.6667v-5.2196c-.4039-.1843-.6039-.3216-.9137-.6628Z";
const KHOI = "m19.5456,11.7877l-.6653-.6653c-.5065.1393-1.0273.2109-1.5469.2109-3.3085,0-6-2.6915-6-6,0-.9623.2489-1.8597.6535-2.6667h-5.6535c-2.0221,0-3.6667,1.6445-3.6667,3.6667v11.3333c0,2.0221,1.6445,3.6667,3.6667,3.6667h11.3333c2.0221,0,3.6667-1.6445,3.6667-3.6667v-5.0325c-.6737-.0749-1.3015-.3593-1.7877-.8464Z";
const KINH = "M17.3333 8.3333a3 3 0 1 0 0-6a3 3 0 1 0 0 6", CAN = "M19.4528 7.4528L21.6667 9.6667";
const KINHT = "m22.3737,8.9596l-1.6071-1.6071c.3513-.5951.5667-1.2796.5667-2.0192,0-2.2057-1.7943-4-4-4s-4,1.7943-4,4,1.7943,4,4,4c.7396,0,1.4243-.2155,2.0192-.5667l1.6071,1.6071c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929c.3907-.3907.3907-1.0235,0-1.414Zm-7.0404-3.6263c0-1.1028.8972-2,2-2s2 .8972,2,2c0,.5501-.2235 1.0488-.584,1.4105-.0009.0009-.0023.0013-.0032.0023s-.0012.0023-.0021.0032c-.3619.3607-.8605.584-1.4105.584-1.1028,0-2-.8972-2-2Z";
const NHAC = "M7.6667 16.3333L11 13L7.6667 9.6667", GACH = "M13 16.3333H16.3333";
const netDen = (part, d, w) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
// Khoảng hở đi theo kính; góc khuyết vốn có thì đi theo khung.
const HO = den("quang", "M17.3333 -.4667a5.8 5.8 0 1 0 0 11.6a5.8 5.8 0 1 0 0-11.6") + netDen("quang", CAN, 5.4667), CHU = netDen("nhac", NHAC, 2) + netDen("gach", GACH, 2);
// Kính nhích ra góc lấy đà rồi lia một vòng dẹt theo chiều kim đồng hồ: xuống phía dấu nhắc, vòng lên cạnh đầu nét khung, về góc.
const [T0, T1, N] = [140, 540, 24], [LX, LY] = [0.7333, -0.7333], [DX, DY] = [-2.0667, 2.7333],  n2 = (v) => +v.toFixed(2), DL = Math.hypot(DX, DY);
const vong = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.45 * u + 0.55 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = Math.sin(2 * Math.PI * e), b = w * (w > 0 ? 0.8667 : 0.6); return { t: Math.round(T0 + (T1 - T0) * u), x: LX * (1 - 0.6 * u) + DX * a + (DY / DL) * b, y: LY * (1 - 0.6 * u) + DY * a - (DX / DL) * b }; });
const moc = (f) => vong.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v))}`).join(", ");
const kinh = { o: "17.3333 5.3333", tx: `${moc((v) => v.x)}, 680G -.1333, 800G 0`, ty: `${moc((v) => v.y)}, 680G .1333, 800G 0`, r: "140O 5, 240S -4, 350S -26, 540S 4, 680G -1.5, 800G 0" };
export default {
  y: "Kính lúp lia một vòng xuống cửa sổ lệnh rồi về góc, dấu nhắc rụt lại rồi nhích tới theo kính, gạch chân nháy một nhịp",
  spec: spec(900, {
    kinh, quang: { ...kinh, s: "140L 1, 300G .95, 430L .95, 540G 1" },
    khung: { o: "12 20.3333", tx: "190G 0, 350O -.6667, 420G -.6667, 600G .1067, 740G 0", ty: "190G 0, 350O .5333, 420G .5333, 600G -.1067, 740G 0" },
    nhac: { o: "9.3333 13", up: "khung", tx: "190G 0, 350O -.5333, 400G -.5333, 535O 1.4667, 560G 1.4667, 730G -.16, 850G 0" },
    gach: { o: "14.6667 16.3333", up: "khung", op: "0L 1, 441L 1, 442L 0, 591L 0, 592L 1", tx: "430G 0, 560O .6667, 620G .6667, 760G -.1067, 860G 0" },
  }, { tron: true }),
  ve: {
    outline: net("gach", GACH) + net("nhac", NHAC) + net("khung", KHUNG) + net("kinh", KINH, 2) + net("kinh", CAN, 2),
    "outline-duo": khoet(HO, mang("khung", NEN, 2, 'opacity=".3"')) + net("gach", GACH) + net("nhac", NHAC) + net("khung", KHUNG) + net("kinh", KINH) + net("kinh", CAN),
    fill: khoet(HO + CHU, mang("khung", KHOI)) + mang("kinh", KINHT, 2),
    "fill-duo": khoet(HO, mang("khung", KHOI, 2, 'opacity=".4"')) + mang("kinh", KINHT) + net("nhac", NHAC) + net("gach", GACH),
  },
};
