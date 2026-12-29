import { spec, track, net, mang, AN } from "./_dung.mjs";
// Đầu tên đi trên một con đường: thẳng lên từ đáy khay, một phần tư vòng tròn tâm (12.75, 9) bán kính 4, rồi thẳng sang phải.
// s là quãng đường dọc đường đó: 0 ở đuôi thân, 6,28 ở cuối cung, 9,78 ở chỗ nghỉ của đầu tên.
// Lúc nghỉ thân là một nét liền theo cung (`than`), đổi chiều dài bằng cách bớt phía đuôi. Khi đuôi đã thu hết lên đoạn thẳng sau đầu tên
// thì đổi sang `bay`, khúc thẳng gắn cứng với đầu tên: mũi tên ngắn lượn theo cung mà thân không quệt vào cánh thành một cục ở khúc cua.
const DUR = 900, so = (n) => +n.toFixed(3);
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const doc = (moc) => { const T = track("t", moc, DUR); return (t) => { if (t <= 0) return T[0][1]; const i = T.findIndex((m) => t <= m[0]), [a, u, e] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); }; };
const CUNG = 2 * Math.PI, NGHI = CUNG + 3.5, DAI = CUNG + 3.25;
const DAU = doc("62L 0, 242S -8.5, 260L -8.5, 436S .95, 550L .95, 800G 0"), DUOI = doc("80S 5.65, 411L 5.75, 475O 6.4, 510L 6.4, 830G 0"), dau = (t) => NGHI + DAU(t);
const LUC = Array.from({ length: 109 }, (_, i) => (DUR * i) / 108), ghi = (f) => LUC.map((t) => `${so(t)}L ${so(f(t))}`).join(", ");
const goc = (t) => Math.min(CUNG, dau(t)) / 4;
const BAY = "M16.25 5H12.25", THAN = "M16 5H12.75C10.541 5 8.75 6.791 8.75 9", MUI = "M13 1.75L16.25 5L13 8.25M16.25 5H15.4";
const KHAY = "M14.25 10.75V13.25C14.25 14.355 13.355 15.25 12.25 15.25H4.75C3.645 15.25 2.75 14.355 2.75 13.25V5.75C2.75 4.645 3.645 3.75 4.75 3.75H8.25";
const NEN = "M14 13.33V5.92C14 4.85961 13.1404 4 12.08 4L4.67 4C3.60961 4 2.75 4.85961 2.75 5.92V13.33C2.75 14.3904 3.60961 15.25 4.67 15.25H12.08C13.1404 15.25 14 14.3904 14 13.33Z";
const KHAYF = "M14.25,10c-.414,0-.75,.336-.75,.75v2.5c0,.689-.561,1.25-1.25,1.25H4.75c-.689,0-1.25-.561-1.25-1.25V5.75c0-.689,.561-1.25,1.25-1.25h3.5c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75h-3.5c-1.517,0-2.75,1.233-2.75,2.75v7.5c0,1.517,1.233,2.75,2.75,2.75h7.5c1.517,0,2.75-1.233,2.75-2.75v-2.5c0-.414-.336-.75-.75-.75Z";
const KHOI = "M11.75 3.5H4.75C3.233 3.5 2 4.733 2 6.25V13.25C2 14.767 3.233 16 4.75 16H11.75C13.267 16 14.5 14.767 14.5 13.25V6.25C14.5 4.733 13.267 3.5 11.75 3.5Z";
const di = {
  o: "16.25 5",
  tx: ghi((t) => 12.75 - 4 * Math.cos(goc(t)) + Math.max(0, dau(t) - CUNG) - 16.25),
  ty: ghi((t) => 4 - 4 * Math.sin(goc(t))),
  r: ghi((t) => (goc(t) * 180) / Math.PI - 90),
};
const ten = (c) => net("than", THAN, c) + net("bay", BAY, c, AN) + net("dau", MUI, c);
export default {
  y: "Mũi tên lùi theo đường cong chui vào khay, chĩa lên, rồi vọt ra lượn đúng đường cong ấy sang phải, đuôi đuổi theo, khay giật lùi rồi yên",
  spec: spec(DUR, {
    dau: di,
    bay: { ...di, op: "78L 0, 79L 1, 411L 1, 412L 0" },
    than: { o: "9 9", d: ghi((t) => DUOI(t) / DAI / 1.01), op: "0L 1, 80L 1, 81L 0, 405L 0, 406L 1" },
    khay: { o: "8.5 9.5", tx: "305L 0, 425O -1.2, 470L -1.2, 740G .12, 840G 0", ty: "305L 0, 425O 1.1, 470L 1.1, 740G -.12, 840G 0" },
  }, { tron: true }),
  ve: {
    outline: net("khay", KHAY) + ten(2),
    "outline-duo": mang("khay", NEN, 2, 'opacity=".3"') + net("khay", KHAY) + ten(1),
    fill: mang("khay", KHAYF) + ten(2),
    "fill-duo": mang("khay", KHOI, 2, 'opacity=".4"') + ten(1),
  },
};
