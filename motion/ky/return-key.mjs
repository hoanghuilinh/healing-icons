import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { mocDoi } from "./arrow-bold-right-from-line.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, hienDong, yenNghi, nutCua } from "./arrow-trend-down.mjs";
// Thân mũi tên là hai khúc gối nhau giữa đoạn đứng: khúc trên ngắn dài ở đuôi, khúc dưới ngắn dài ở mũi.
const TAT = 21.5217, DT = 5.4277, TOI = 16.0944, NGHI = 13.4277, am = (m) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => -x || 0);
/** Lúc đuôi còn nguyên thì thân là một nét liền (than); chỉ từ rut[0] tới rut[1] ms mới thay bằng hai khúc, khỏi lộ chỗ gối nhau. phim: kênh của cả phím; mui: đầu mũi chạy ngang (dương là lùi về khúc ngoặt); duoi: đuôi rút vào bao nhiêu dọc đường; cup: cánh khép. */
export const goPhim = (dur, { phim, mui, duoi, cup, rut }) => {
  const M = doc("tx", mui, dur), D = doc("tx", duoi, dur), op = hienDong(dur), [a, b] = rut.map((t) => mocDoi(Math.round(t * 0.06) + 0.155, dur)), s = (x) => +x.toFixed(1);
  const opRut = `0L 0, ${a}L 0, ${s(a + 0.6)}L 1, ${s(b - 0.4)}L 1, ${s(b + 0.2)}L 0`, opLien = `0L 0, 1L 1, ${s(a - 0.4)}L 1, ${s(a + 0.2)}L 0, ${b}L 0, ${s(b + 0.6)}L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  return spec(dur, {
    root: phim, yen: yenNghi(dur), nen: { o: "12 12", op },
    than: gon({ o: "17.6667 11", d: gonMoc((t) => (2.6667 + M(t)) / TAT / 1.01, dur, 0.002, nutCua(mui), 0, 4), op: opLien }),
    tren: gon({ o: "17.6667 11", d: gonMoc((t) => D(t) / DT / 1.01, dur, 0.003, nutCua(duoi), 0, 4), op: opRut }), duoi: gon({ o: "17.6667 11", d: gonMoc((t) => (1 - (NGHI - M(t)) / TOI) / 1.01, dur, 0.002, nutCua(mui), 0, 4), op: opRut }),
    c1: gon({ o: "6.3333 13.6667", tx: mui, r: am(cup), op }), c2: gon({ o: "6.3333 13.6667", tx: mui, r: cup, op }),
  }, { tron: true });
};
const dong = (f) => f("than", "M14.3333 8.3333h2c.736 0 1.3333.5973 1.3333 1.3333v2.6667c0 .736-.5973 1.3333-1.3333 1.3333H3.6667") + f("tren", "M17.6667 11V9.6667C17.6667 8.9307 17.0693 8.3333 16.3333 8.3333H14.3333") + f("duoi", "M17.6667 11V12.3333C17.6667 13.0693 17.0693 13.6667 16.3333 13.6667H3.6667") + f("c1", "M6.3333 13.6667 9 11") + f("c2", "M6.3333 13.6667 9 16.3333");
const THAN = "M14.3333 8.3333h2c.736 0 1.3333.5973 1.3333 1.3333v2.6667c0 .736-.5973 1.3333-1.3333 1.3333H6.3333", DAU = "M9 11 6.3333 13.6667 9 16.3333";
const VIEN = "M19 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667Z", DAC = "M19 2.6667H5C2.9773 2.6667 1.3333 4.3107 1.3333 6.3333V17.6667C1.3333 19.6893 2.9773 21.3333 5 21.3333H19C21.0227 21.3333 22.6667 19.6893 22.6667 17.6667V6.3333C22.6667 4.3107 21.0227 2.6667 19 2.6667Z";
const TO = "M19 2.6667H5c-2.0227 0-3.6667 1.644-3.6667 3.6667V17.6667c0 2.0227 1.644 3.6667 3.6667 3.6667H19c2.0227 0 3.6667-1.644 3.6667-3.6667V6.3333c0-2.0227-1.644-3.6667-3.6667-3.6667Zm-.3333 9.6667c0 1.2867-1.0467 2.3333-2.3333 2.3333H8.748l.96.96c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933s-.512-.0973-.7067-.2933l-2.6667-2.6667c-.3907-.3907-.3907-1.024 0-1.4147l2.6667-2.6667c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-.96.96h7.5853c.184 0 .3333-.1493.3333-.3333v-2.6667c0-.184-.1493-.3333-.3333-.3333h-2c-.552 0-1-.448-1-1s.448-1 1-1h2c1.2867 0 2.3333 1.0467 2.3333 2.3333v2.6667Z";
const DUO = "M18.6667 12.3333C18.6667 13.62 17.62 14.6667 16.3333 14.6667H8.748L9.708 15.6267C10.0987 16.0173 10.0987 16.6507 9.708 17.0413 9.5133 17.236 9.2573 17.3347 9.0013 17.3347 8.7453 17.3347 8.4893 17.2373 8.2947 17.0413L5.628 14.3747C5.2373 13.984 5.2373 13.3507 5.628 12.96L8.2947 10.2933C8.6853 9.9026 9.3187 9.9026 9.7093 10.2933 10.1 10.684 10.1 11.3173 9.7093 11.708L8.7493 12.668H16.3347C16.5187 12.668 16.668 12.5186 16.668 12.3346V9.668C16.668 9.484 16.5187 9.3346 16.3347 9.3346H14.3347C13.7827 9.3346 13.3347 8.8866 13.3347 8.3346 13.3347 7.7826 13.7827 7.3346 14.3347 7.3346H16.3347C17.6213 7.3346 18.668 8.3813 18.668 9.668V12.3346L18.6667 12.3333Z";
const ten = (c) => net("yen", THAN, c) + net("yen", DAU, c) + dong((k, d) => net(k, d, c, AN));
export const VE = {
  outline: net("vien", VIEN) + ten(2), "outline-duo": mang("vien", VIEN, 2, 'opacity=".3"') + net("vien", VIEN) + ten(1),
  fill: mang("yen", TO) + khoet(netDen("yen", THAN + DAU) + dong((k, d) => netDen(k, d, 2, AN)), mang("nen", DAC, 1, AN)),
  "fill-duo": mang("vien", DAC, 2, 'opacity=".4"') + mang("yen", DUO) + dong((k, d) => net(k, d, 1, AN)),
};
const DUR = 900;
export default {
  y: "Phím Enter bị bấm lún xuống, mũi tên co lùi về sát khúc ngoặt, rồi lao vụt sang trái cộp vào vách, phím bật nẩy lên hất mũi dội lại, phím rơi xuống nhún một cái và mũi về chỗ",
  spec: goPhim(DUR, {
    phim: { o: "12 21.3333", ty: "133.333S 1.9, 400L 1.9, 500O -2.3, 533.333L -2.3, 650F .9, 783.333S 0", sy: "133.333S .88, 400L .88, 500O 1, 616.667L 1, 666.667O .94, 783.333S 1", sx: "133.333S .97, 400L .97, 500O 1, 616.667L 1, 666.667O 1.02, 783.333S 1" },
    mui: "166.667S 3.4, 216.667L 3.4, 383.333F -1.2, 433.333L -1.2, 566.667O 1.9, 716.667S -.3, 816.667S 0", duoi: "233.333L 0, 383.333S 2.7, 433.333L 2.7, 616.667S 0",
    rut: [233.333, 616.667], cup: "166.667S 13, 216.667L 13, 366.667S -12, 400L -12, 500O 8, 700S 0",
  }),
  ve: VE,
};
