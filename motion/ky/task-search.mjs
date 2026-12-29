import { spec, net, mang, khoet, den } from "./_dung.mjs";
const KHUNG = "m7.917,2.75h-3.167c-1.1046,0-2,.8955-2,2v8.5c0,1.1045.8954,2,2,2h8.5c1.1046,0,2-.8955,2-2v-3.1816";
const NEN = "m14.5647,8.8382l-.4045-.4964c-.3799.1045-.7705.1582-1.1602.1582-2.4814,0-4.5-2.0186-4.5-4.5,0-.3649.0574-.7141.1442-1.0521l-.3031-.1979h-3.5912c-1.105,0-2,.8999-2,2v8.5c0,1.1001.895,2,2,2h8.5c1.105,0,2-.8999,2-2v-3.9147c-.3029-.1382-.4529-.2412-.6853-.4971Z";
const KHOI = "m14.6592,8.8408l-.499-.499c-.3799.1045-.7705.1582-1.1602.1582-2.4814,0-4.5-2.0186-4.5-4.5,0-.7217.1867-1.3948.4901-2h-4.2401c-1.5166,0-2.75,1.2334-2.75,2.75v8.5c0,1.5166,1.2334,2.75,2.75,2.75h8.5c1.5166,0,2.75-1.2334,2.75-2.75v-3.7744c-.5053-.0562-.9761-.2695-1.3408-.6348Z";
const KINH = "M13 6.25a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 1 0 0 4.5", CAN = "M14.5896 5.5896L16.25 7.25";
const KINHT = "m16.7803,6.7197l-1.2053-1.2053c.2635-.4463.425-.9597.425-1.5144,0-1.6543-1.3457-3-3-3s-3,1.3457-3,3,1.3457,3,3,3c.5547,0,1.0682-.1616,1.5144-.425l1.2053,1.2053c.1465.1465.3379.2197.5303.2197s.3838-.0732.5303-.2197c.293-.293.293-.7676,0-1.0605Zm-5.2803-2.7197c0-.8271.6729-1.5,1.5-1.5s1.5.6729,1.5,1.5c0,.4126-.1676.7866-.438,1.0579-.0007.0007-.0017.001-.0024.0017s-.0009.0017-.0016.0024c-.2714.2705-.6454.438-1.0579.438-.8271,0-1.5-.6729-1.5-1.5Z";
const NHAC = "M5.75 12.25L8.25 9.75L5.75 7.25", GACH = "M9.75 12.25H12.25";
const netDen = (part, d, w) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
// Khoảng hở đi theo kính; góc khuyết vốn có thì đi theo khung.
const HO = den("quang", "M13 -.35a4.35 4.35 0 1 0 0 8.7a4.35 4.35 0 1 0 0-8.7") + netDen("quang", CAN, 4.1), CHU = netDen("nhac", NHAC, 1.5) + netDen("gach", GACH, 1.5);
// Kính nhích ra góc lấy đà rồi lia một vòng dẹt theo chiều kim đồng hồ: xuống phía dấu nhắc, vòng lên cạnh đầu nét khung, về góc.
const [T0, T1, N] = [140, 540, 24], [LX, LY] = [0.55, -0.55], [DX, DY] = [-1.55, 2.05],  n2 = (v) => +v.toFixed(2), DL = Math.hypot(DX, DY);
const vong = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.45 * u + 0.55 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = Math.sin(2 * Math.PI * e), b = w * (w > 0 ? 0.65 : 0.45); return { t: Math.round(T0 + (T1 - T0) * u), x: LX * (1 - 0.6 * u) + DX * a + (DY / DL) * b, y: LY * (1 - 0.6 * u) + DY * a - (DX / DL) * b }; });
const moc = (f) => vong.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v))}`).join(", ");
const kinh = { o: "13 4", tx: `${moc((v) => v.x)}, 680G -.1, 800G 0`, ty: `${moc((v) => v.y)}, 680G .1, 800G 0`, r: "140O 5, 240S -4, 350S -26, 540S 4, 680G -1.5, 800G 0" };
export default {
  y: "Kính lúp lia một vòng xuống cửa sổ lệnh rồi về góc, dấu nhắc rụt lại rồi nhích tới theo kính, gạch chân nháy một nhịp",
  spec: spec(900, {
    kinh, quang: { ...kinh, s: "140L 1, 300G .95, 430L .95, 540G 1" },
    khung: { o: "9 15.25", tx: "190G 0, 350O -.5, 420G -.5, 600G .08, 740G 0", ty: "190G 0, 350O .4, 420G .4, 600G -.08, 740G 0" },
    nhac: { o: "7 9.75", up: "khung", tx: "190G 0, 350O -.4, 400G -.4, 535O 1.1, 560G 1.1, 730G -.12, 850G 0" },
    gach: { o: "11 12.25", up: "khung", op: "0L 1, 441L 1, 442L 0, 591L 0, 592L 1", tx: "430G 0, 560O .5, 620G .5, 760G -.08, 860G 0" },
  }, { tron: true }),
  ve: {
    outline: net("gach", GACH) + net("nhac", NHAC) + net("khung", KHUNG) + net("kinh", KINH, 2) + net("kinh", CAN, 2),
    "outline-duo": khoet(HO, mang("khung", NEN, 2, 'opacity=".3"')) + net("gach", GACH) + net("nhac", NHAC) + net("khung", KHUNG) + net("kinh", KINH) + net("kinh", CAN),
    fill: khoet(HO + CHU, mang("khung", KHOI)) + mang("kinh", KINHT, 2),
    "fill-duo": khoet(HO, mang("khung", KHOI, 2, 'opacity=".4"')) + mang("kinh", KINHT) + net("nhac", NHAC) + net("gach", GACH),
  },
};
