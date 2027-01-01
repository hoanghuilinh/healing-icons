import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veDay, dayNoi } from "./connected-dots.mjs";
import { gon } from "./circle-open-arrow-down-left.mjs";
import { nhe } from "./dollar-value-down.mjs";
// Mũi tên thẳng đứng (đầu và đuôi có quãng đi riêng nên thân dài ngắn thật) và ba dòng đầu trái đứng yên, đầu phải chạy. Nét luôn dày 2.
const X = 17, MUI = [X, 20.3333], DUOI = [X, 8.3333], DONG = [[3.6667, 3.6667, 17], [3.6667, 8.3333, 12.3333], [3.6667, 13, 12.3333]], O = "12 12";
/** mui, duoi: đầu và đuôi mũi tên dời dọc (dương là xuống); d1, d2, d3: đầu phải của ba dòng dời ngang; lac: cả mũi tên dạt ngang; ha: các dòng dời dọc khi mũi tên cắm xuống. */
export const xepDong = (dur, moc) => {
  const f = (k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0), m = f("mui"), q = f("duoi"), lac = f("lac"), ha = f("ha"), op = yenDong(dur);
  return nhe(gon({
    yen: { o: O, op: op.yen }, can: dayNoi(dur, DUOI, MUI, (t) => [X + lac(t), DUOI[1] + q(t)], (t) => [X + lac(t), MUI[1] + m(t)]),
    dau: { ...khung(dur, O, undefined, (t) => ({ tx: lac(t), ty: m(t) }), [1, 2, dur - 3, dur - 2]), op: op.dong },
    ...Object.fromEntries(DONG.map(([a, y, b], i) => { const g = f(`d${i + 1}`); return [`d${i + 1}`, dayNoi(dur, [a, y], [b, y], (t) => [a, y + ha(t)], (t) => [b + g(t), y + ha(t)])]; })),
  }));
};
const ten = (c) => veDay("can", DUOI, MUI, c) + net("dau", "M13.6667 17 17 20.3333 20.3333 17", c, AN), dong = (c) => DONG.map(([a, y, b], i) => veDay(`d${i + 1}`, [a, y], [b, y], c)).join("");
const TEN = "M13.6667 17 17 20.3333 20.3333 17M17 20.3333V8.3333", NET = DONG.map(([a, y, b]) => `M${a} ${y}H${b}`).join("");
const TENT = "m19.6267 16.2933-1.6267 1.6267V8.3333c0-.552-.448-1-1-1s-1 .448-1 1v9.5853l-1.6267-1.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l3.3333 3.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.3333-3.3333c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0Z", TEND = "M19.6267 16.2933 18 17.92V8.3333C18 7.7813 17.552 7.3333 17 7.3333 16.448 7.3333 16 7.7813 16 8.3333V17.9187L14.3733 16.292C13.9827 15.9013 13.3493 15.9013 12.9587 16.292 12.568 16.6827 12.568 17.316 12.9587 17.7067L16.292 21.04C16.4867 21.2347 16.7427 21.3333 16.9987 21.3333 17.2547 21.3333 17.5107 21.236 17.7053 21.04L21.0387 17.7067C21.4293 17.316 21.4293 16.6827 21.0387 16.292 20.648 15.9013 20.0147 15.9013 19.624 16.292L19.6267 16.2933Z";
const DONGT = ["M13.3333 13c0-.552-.448-1-1-1H3.6667c-.552 0-1 .448-1 1s.448 1 1 1h8.6667c.552 0 1-.448 1-1Z", "M3.6667 9.3333h8.6667c.552 0 1-.448 1-1s-.448-1-1-1H3.6667c-.552 0-1 .448-1 1s.448 1 1 1Z", "M3.6667 4.6667H17c.552 0 1-.448 1-1s-.448-1-1-1H3.6667c-.552 0-1 .448-1 1s.448 1 1 1Z"], DONGD = ["M13.3333 13C13.3333 12.448 12.8853 12 12.3333 12H3.6667C3.1147 12 2.6667 12.448 2.6667 13 2.6667 13.552 3.1147 14 3.6667 14H12.3333C12.8853 14 13.3333 13.552 13.3333 13Z", "M3.6667 9.3333H12.3333C12.8853 9.3333 13.3333 8.8853 13.3333 8.3333 13.3333 7.7813 12.8853 7.3333 12.3333 7.3333H3.6667C3.1147 7.3333 2.6667 7.7813 2.6667 8.3333 2.6667 8.8853 3.1147 9.3333 3.6667 9.3333Z", "M3.6667 4.6667H17C17.552 4.6667 18 4.2187 18 3.6667 18 3.1147 17.552 2.6667 17 2.6667H3.6667C3.1147 2.6667 2.6667 3.1147 2.6667 3.6667 2.6667 4.2187 3.1147 4.6667 3.6667 4.6667Z"];
const DUR = 920;
export default {
  y: "Mũi tên bị cuốn lên cao, ngắn lại, gạt các dòng thụt vào từ dưới lên, rồi buông tay rơi tuột xuống, mũi qua khỏi dòng nào thì dòng ấy bật dài ra về đúng cỡ, từ dài tới ngắn, mũi cắm đáy rồi nhún lên",
  spec: spec(DUR, xepDong(DUR, {
    mui: "235S -10.4, 265L -10.4, 415F 1.2, 465O 1.45, 520L 1.45, 690G -.4, 830G 0", duoi: "235S -3.9, 265L -3.9, 430F 2, 500O 2.6, 530L 2.6, 710G -.5, 850G 0",
    d1: "60L 0, 215S -7.5, 375L -7.5, 520O 1.6, 560L 1.6, 740G -.3, 870G 0", d2: "30L 0, 190S -4.2, 400L -4.2, 540O 1.7, 580L 1.7, 760G -.3, 890G 0", d3: "150S -4.2, 430L -4.2, 565O 1.7, 600L 1.7, 775G -.3, 900G 0",
  }), { tron: true }),
  ve: {
    outline: net("yen", NET) + dong(1) + net("yen", TEN, 2) + ten(2),
    "outline-duo": net("yen", NET) + dong(1) + net("yen", TEN) + ten(1),
    fill: DONGT.map((d) => mang("yen", d)).join("") + dong(1) + mang("yen", TENT, 2) + ten(2),
    "fill-duo": mo(0.4, ...DONGD.map((d) => mang("yen", d, 2)), dong(2)) + mang("yen", TEND) + ten(1),
  },
};
