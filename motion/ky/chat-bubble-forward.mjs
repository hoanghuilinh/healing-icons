import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { KHOI, KHOID } from "./chat-bubble-quote.mjs";
const T = '" fill="none" stroke="#000" stroke-width="2" stroke-linecap="', PHANG = 'style="stroke-linecap:butt"';
const lo = (part, d, cap = "round") => `<path data-part="${part}${T}${cap}" stroke-linejoin="round" d="${d}"/>`;
/** Đổi giá trị của một dãy mốc bằng f, giữ mốc và đường cong. */
export const doi = (moc, f) => moc.split(",").map((x) => { const [a, v] = x.trim().split(" "); return `${a} ${+f(+v).toFixed(4)}`; }).join(", ");
/** Mũi tên nối liền lưng bong bóng: đầu (`dau`) chạy theo `di`, cán (`can`, `canD`) dài ngắn theo nên hai phần không bao giờ rời nhau và nét luôn dày 2. (x0, y): gốc cán, L, LD: cán dài bao nhiêu ở ba style đầu và ở Fill Duo. */
export const phong = (di, y, { x0 = 4.3333, L = 9.6667, xD = 5.5, LD = 8.5 } = {}) => ({
  dau: { o: `${x0} ${y}`, up: "than", tx: di },
  can: { o: `${x0} ${y}`, up: "than", sx: doi(di, (v) => 1 + v / L) },
  canD: { o: `${xD} ${y}`, up: "than", sx: doi(di, (v) => 1 + v / LD) },
});
const KHUNG = "M5.5 11H4.3333c-.736 0-1.3333.5973-1.3333 1.3333v9.3333l5-4h10.3333c1.4733 0 2.6667-1.1933 2.6667-2.6667V6.3333c0-1.4733-1.1933-2.6667-2.6667-2.6667H5.6667c-1.4733 0-2.6667 1.1933-2.6667 2.6667v.6667", CAN = "M4.3333 11H14", DAU = "M11 7.6667L14.3333 11L11 14.3333";
const NEN = "M18.3333 3.6667H5.3333C3.86 3.6667 2.6667 4.86 2.6667 6.3333V21.6667L7.6667 17.6667H18.3333C19.8067 17.6667 21 16.4733 21 15V6.3333C21 4.86 19.8067 3.6667 18.3333 3.6667Z";
// Bản Fill: miệng khuyết loe ở lưng đi theo thân, cán và đầu mũi tên là lỗ khoét.
const LOE = "M-4 8.6667H2c0 .736.5973 1.3333 1.3333 1.3333H5.5V12H3.3333c-.736 0-1.3333.5973-1.3333 1.3333H-4Z";
const phu = (c) => net("can", CAN, 1, PHANG) + net("dau", DAU, c);
// Thân được kéo đi: đầu trên trôi trước, đuôi bị bỏ lại (k quanh mép trên); phanh lại thì cả khối vểnh đuôi quanh góc dưới phải (root).
const DI = "170S -4.4, 205L -4.4, 365O 3, 450L 3, 650G -.6, 800G 0";
export default {
  y: "Mũi tên lùi sâu chạm vào lưng bong bóng làm nó trượt lui, rồi phóng tới kéo cả bong bóng trượt theo, đuôi bị bỏ lại phía sau, phanh gấp thì đuôi vểnh lên rồi rơi về",
  spec: spec(900, {
    root: { o: "18.3333 17.6667", r: "390L 0, 520O 5, 550L 5, 690F 0, 780O -.8, 880G 0" },
    ...phong(DI, 11),
    than: { o: "12 3.6667", tx: "100L 0, 195O -1.3, 245L -1.3, 400O 1.2, 440L 1, 520G -.1, 690G 0", k: "245L 0, 330O -7, 440G 0" },
  }),
  ve: {
    outline: net("than", KHUNG) + phu(2),
    "outline-duo": mang("than", NEN, 2, 'opacity=".3"') + net("than", KHUNG) + phu(1),
    fill: khoet(den("than", LOE) + lo("can", CAN, "butt") + lo("dau", DAU), mang("than", KHOI)),
    "fill-duo": mang("than", KHOID, 2, 'opacity=".4"') + net("than", "M4.993 11H6") + net("canD", "M5.5 11H14", 1, PHANG) + net("dau", DAU),
  },
};
