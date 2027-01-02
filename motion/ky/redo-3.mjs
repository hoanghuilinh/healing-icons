import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { gon, hienDong, yenNghi } from "./arrow-trend-down.mjs";
import { quay } from "./play-rotate-clockwise.mjs";
const so = (n) => +n.toFixed(4), TAM = [11.974, 12], R = 9, DUOI = 34.16, MUI = 337.1, O = TAM.join(" "), MT = "20.616 9", tai = (g) => TAM.map((c, i) => so(c + R * [Math.cos, Math.sin][i]((g * Math.PI) / 180))).join(" ");
const n = 32, CUNG = `M${tai(DUOI)}` + Array.from({ length: n }, (_, i) => `A${R} ${R} 0 0 1 ${tai(DUOI + ((MUI - DUOI) * (i + 1)) / n)}`).join("");
/** vong: kênh của cả vòng; rut: đuôi rút lại (0 đến 1); lac: đầu mũi gật quanh đỉnh mũi (độ); canh: hai cánh ngắn đi (0 đến 1). */
export const chayVong = (dur, { vong, rut, lac, canh, root }) => {
  const op = hienDong(dur);
  return { ...(root ? { root } : {}), yen: yenNghi(dur), nen: gon({ o: "12 12", s: vong.s }), vong: { o: O, ...vong }, cung: gon({ o: O, up: "vong", d: rut?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => so(-x / 1.01) || 0), op }), dau: gon({ o: MT, up: "vong", r: lac, d: canh, op }) };
};
const YC = "m19.422 17.0536c-1.6188 2.3823-4.3511 3.9464-7.4483 3.9464-4.9705 0-9-4.0295-9-9s4.0295-9 9-9c3.7276 0 6.9252 2.2661 8.2916 5.4949", YD = "M15.5057 8.2867L20.616 9L21.3241 3.8891";
const TC = "m11.974 22c-5.5143 0-10-4.4857-10-10S6.4596 2 11.974 2c4.0267 0 7.6425 2.3965 9.2129 6.1048.2148.5084-.0228 1.0957-.5312 1.3112-.5131.2148-1.0957-.0228-1.3112-.5312-1.2559-2.9675-4.1491-4.8848-7.3704-4.8848-4.4115 0-8 3.5885-8 8s3.5885 8 8 8c2.6529 0 5.1283-1.3119 6.6204-3.5084.3119-.4584.9343-.5749 1.3893-.2649.4571.3099.5755.9323.2649 1.3887-1.8652 2.7455-4.9584 4.3848-8.2748 4.3848Z";
const TD = "m20.6159 10c-.0463 0-.0924-.0032-.138-.0097l-5.11-.7136c-.5475-.0761-.9291-.5813-.8523-1.1283.0768-.5475.5892-.9232 1.1283-.8523l4.1192.5749.5709-4.1192c.0749-.5469.5703-.9309 1.1276-.8528.5469.0755.9291.5807.8528 1.1276l-.7083 5.1107c-.0364.2631-.1757.5007-.3873.6601-.1745.1321-.3867.2025-.6028.2025Z";
const dau = net("dau", `M${MT}L15.5057 8.2867`, 1, AN) + net("dau", `M${MT}L21.3241 3.8891`, 1, AN), cung = (c) => net("cung", CUNG, c, AN);
const DUR = 1150;
export default {
  y: "Làm lại cho bằng được: mũi chạy được nửa vòng thì hụt hơi chậm dần, cánh rũ xuống rồi cả vòng tụt về, khựng lại thu mình dậm đà, rồi phóng một mạch trọn vòng, vọt quá một chút rồi khớp chỗ",
  spec: spec(DUR, chayVong(DUR, {
    vong: { r: quay(DUR, [[0, 233.333, 0, 125, 83, 133], [233.333, 416.667, 125, -14, 60, 50], [416.667, 466.667, -14, -22, 20, 30], [466.667, 833.333, -22, 367, 50, 40], [850, 983.333, 367, 360, 60, 60]]), s: "66.667S .9, 283.333L .89, 416.667S .94, 466.667S .87, 566.667O .92, 833.333L .92, 1000S 1" },
    rut: "416.667L 0, 466.667S .22, 616.667L .22, 833.333S 0", lac: "133.333L 0, 250S 30, 366.667S -18, 466.667S 0", canh: "50S .32, 166.667L .32, 233.333S .42, 283.333L .42, 366.667S .32, 416.667L .32, 466.667S .2, 850L .2, 1000S 0",
  }), { tron: true }),
  ve: {
    outline: net("yen", YC, 2) + cung(2) + net("yen", YD) + dau,
    "outline-duo": mang("nen", "m12 21c4.9705 0 9-4.0295 9-9s-4.0295-9-9-9-9 4.0295-9 9 4.0295 9 9 9Z", 2, 'opacity=".3"') + net("yen", YC) + cung(1) + net("yen", YD) + dau,
    fill: mang("yen", TC, 2) + cung(2) + mang("yen", TD) + dau, "fill-duo": mo(0.4, mang("yen", TC, 2), cung(2)) + mang("yen", TD) + dau,
  },
};
