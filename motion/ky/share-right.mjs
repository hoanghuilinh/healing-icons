import { spec, track, net, mang, AN } from "./_dung.mjs";
// Đầu tên chỉ lùi rồi phóng trên đoạn thẳng cuối, dừng trước mép khay để cánh không quệt vào khay.
// s là quãng đường dọc thân: 0 ở đuôi, 6,28 ở cuối cung (x 12,75), 9,78 ở chỗ nghỉ của đầu tên.
// Lúc nghỉ thân là một nét liền theo cung (`than`), thu ngắn bằng cách bớt phía đuôi. Khi đuôi đã thu hết lên đoạn thẳng sau đầu tên
// thì đổi sang `bay`, khúc thẳng đi theo đầu tên, dài ngắn theo khoảng cách từ đầu tới đuôi.
const DUR = 820, so = (n) => +n.toFixed(3);
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const doc = (moc) => { const T = track("t", moc, DUR); return (t) => { if (t <= 0) return T[0][1]; const i = T.findIndex((m) => t <= m[0]), [a, u, e] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); }; };
const CUNG = (8 * Math.PI) / 3, NGHI = CUNG + 4.6667, DAI = CUNG + 4.3333;
const DAU = doc("62L 0, 205S -4.2667, 225L -4.2667, 345S 1.2667, 460L 1.2667, 700G 0"), DUOI = doc("90S 7.8667, 205S 5.2, 260L 5.2, 420G 8.8, 440L 8.8, 750G 0");
const LUC = Array.from({ length: 109 }, (_, i) => (DUR * i) / 108), ghi = (f) => LUC.map((t) => `${so(t)}L ${so(f(t))}`).join(", ");
const KHUC = 9.3333;
const BAY = "M21.6667 6.6667H12.3333", THAN = "M21.3333 6.6667H17C14.0547 6.6667 11.6667 9.0547 11.6667 12", MUI = "M17.3333 2.3333L21.6667 6.6667L17.3333 11M21.6667 6.6667H20.5333";
const KHAY = "M19 14.3333V17.6667C19 19.14 17.8067 20.3333 16.3333 20.3333H6.3333C4.86 20.3333 3.6667 19.14 3.6667 17.6667V7.6667C3.6667 6.1933 4.86 5 6.3333 5H11";
const NEN = "M18.6667 17.7733V7.8933C18.6667 6.4795 17.5205 5.3333 16.1067 5.3333L6.2267 5.3333C4.8128 5.3333 3.6667 6.4795 3.6667 7.8933V17.7733C3.6667 19.1872 4.8128 20.3333 6.2267 20.3333H16.1067C17.5205 20.3333 18.6667 19.1872 18.6667 17.7733Z";
const KHAYF = "M19,13.3333c-.552,0-1,.448-1,1v3.3333c0,.9187-.748,1.6667-1.6667,1.6667H6.3333c-.9187,0-1.6667-.748-1.6667-1.6667V7.6667c0-.9187,.748-1.6667,1.6667-1.6667h4.6667c.552,0,1-.448,1-1s-.448-1-1-1h-4.6667c-2.0227,0-3.6667,1.644-3.6667,3.6667v10c0,2.0227,1.644,3.6667,3.6667,3.6667h10c2.0227,0,3.6667-1.644,3.6667-3.6667v-3.3333c0-.552-.448-1-1-1Z";
const KHOI = "M15.6667 4.6667H6.3333C4.3107 4.6667 2.6667 6.3107 2.6667 8.3333V17.6667C2.6667 19.6893 4.3107 21.3333 6.3333 21.3333H15.6667C17.6893 21.3333 19.3333 19.6893 19.3333 17.6667V8.3333C19.3333 6.3107 17.6893 4.6667 15.6667 4.6667Z";
const di = { o: "21.6667 6.6667", tx: ghi(DAU) };
const ten = (c) => net("than", THAN, c) + net("bay", BAY, c, AN) + net("dau", MUI, c);
export default {
  y: "Mũi tên thu đuôi, lùi vào sát miệng khay lấy đà rồi vọt sang phải, thân căng ra, khay giật lùi, đuôi thả lại thành đường cong",
  spec: spec(DUR, {
    dau: di,
    bay: { ...di, d: ghi((t) => Math.max(0, 1 - (NGHI + DAU(t) - DUOI(t)) / KHUC) / 1.01), op: "90L 0, 91L 1, 440L 1, 441L 0" },
    than: { o: "12 12", d: ghi((t) => DUOI(t) / DAI / 1.01), op: "0L 1, 91L 1, 92L 0, 439L 0, 440L 1" },
    khay: { o: "11.3333 12.6667", tx: "255L 0, 375O -1.6, 420L -1.6, 640G .16, 760G 0", ty: "255L 0, 375O 1.4667, 420L 1.4667, 640G -.16, 760G 0" },
  }, { tron: true }),
  ve: {
    outline: net("khay", KHAY) + ten(2),
    "outline-duo": mang("khay", NEN, 2, 'opacity=".3"') + net("khay", KHAY) + ten(1),
    fill: mang("khay", KHAYF) + ten(2),
    "fill-duo": mang("khay", KHOI, 2, 'opacity=".4"') + ten(1),
  },
};
