import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
import { ghiGon } from "./chevron-down.mjs";
const TICH = "M7.3333 12C8.484 13.156 9.3827 14.4907 10.1333 15.9493C11.876 12.628 14.0533 9.9947 16.6667 8.052", MUI = "M17.6667 17.6667L20.3333 20.3333L17.6667 23";
// Khung là một sợi dây: đuôi ở cạnh phải, chạy ngược kim đồng hồ qua trên, trái, dưới rồi thành mũi tên. Khe chạy (xung) nằm giữa hai đoạn:
//   sau: từ đuôi tới khe; truoc: từ khe tới cạnh dưới (vẽ ngược, cắt ở phía khe); cuoi: khúc cuối đi cùng mũi.
const VONG = "V6.3333C20.3333 4.8606 19.1394 3.6667 17.6667 3.6667H6.3333C4.8606 3.6667 3.6667 4.8606 3.6667 6.3333V17.6667C3.6667 19.1395 4.8606 20.3333 6.3333 20.3333";
const KHUNG = `M20.3333 14.6667${VONG}H20.3333`, SAU = chia(`M20.3333 14.6667${VONG}H27`), TRUOC = chia("M15 20.3333H6.3333C4.8606 20.3333 3.6667 19.1395 3.6667 17.6667V6.3333C3.6667 4.8606 4.8606 3.6667 6.3333 3.6667H17.6667C19.1394 3.6667 20.3333 4.8606 20.3333 6.3333V14.6667");
const LS = dodai(SAU), LT = dodai(TRUOC), DAI = LS - 6.6667, LC = 6.6;
/** t0: tích chạm, t1: khe tới mũi; mui: mốc dời của mũi; khe: độ hở (tim nét tới tim nét); tich: nhịp dấu tích. */
export const xung = (dur, { t0, t1, mui, khe = 5, tich }) => {
  const H = doc("tx", mui, dur), sau = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / (t1 - t0))); return Math.min(3 + (DAI + H(t) - 3) * k ** 1.25, DAI + H(t) - 0.9); };
  const G = (t) => khe * Math.min(1, Math.max(0, (t - t0) / 50)) * Math.min(1, Math.max(0, (t1 - t) / 40));
  const con = (t) => LT - Math.max(0, sau(t) + (t < t0 ? -3 : G(t))), het = (() => { let t = t0; while (con(t) > 1) t++; return t; })();
  const chot = (v) => +v.toFixed(4);
  return spec(dur, {
    khung: { o: "12 12", op: "0L 0" },
    sau: { o: "12 12", d: ghiGon((t) => chot((1 - Math.min(LS, sau(t)) / LS) / 1.01), dur, 0.0006), op: `0L 0, ${t0 - 1}L 0, ${t0}L 1` },
    truoc: { o: "12 12", d: ghiGon((t) => chot((1 - Math.max(1, con(t)) / LT) / 1.01), dur, 0.0006), op: `0L 1, ${het}L 1, ${het + 1}L 0` },
    cuoi: { o: "12 12", tx: mui, d: ghiGon((t) => chot((1 - Math.min(LC, Math.max(1.4, DAI + H(t) - sau(t) - G(t))) / LC) / 1.01), dur, 0.002), op: "0L 1" },
    mui: { o: "12 12", tx: mui },
    tich,
    // Nền nhạt co vào trong nét viền trước khi khe chạy, để khe và góc mở không lộ mép nền.
    nen: { o: "12 12", s: `${Math.round(t0 * 0.55)}S .915, ${t1 + 60}L .915, ${t1 + 260}S 1` },
  }, { tron: true });
};
const dong = (c) => net("sau", SAU, c, AN) + net("truoc", TRUOC, c, AN) + net("cuoi", "M20.3333 20.3333H13.7333", c, AN);
const O = "m17.6667 3.6667H6.3333c-1.4728 0-2.6667 1.1939-2.6667 2.6667v11.3333c0 1.4728 1.1939 2.6667 2.6667 2.6667h11.3333c1.4728 0 2.6667-1.1939 2.6667-2.6667V6.3333c0-1.4728-1.1939-2.6667-2.6667-2.6667Z";
export default {
  y: "Dấu tích rút lại rồi quất vào mép khung, cú quất thả một xung chạy vòng quanh dây khung, tới góc dưới thì hích mũi tên vọt ra: xong, đi tiếp",
  spec: xung(860, {
    t0: 246, t1: 478, mui: "140S -1.3, 425L -1.3, 520O 2.2, 660G -.3, 790G 0",
    tich: { o: "10.1333 15.9493", d: "125S .3, 150L .3, 250F 0", r: "125S -9, 250F 5, 400G -2, 540G 0", ty: "125S -1, 235F .5, 400G 0" },
  }),
  ve: {
    outline: net("khung", KHUNG) + dong(1) + net("mui", MUI) + net("tich", TICH, 2),
    "outline-duo": mang("nen", O, 2, 'opacity=".3"') + net("khung", KHUNG) + dong(1) + net("mui", MUI) + net("tich", TICH),
    fill: net("khung", KHUNG) + dong(1) + net("mui", MUI) + net("tich", TICH, 2),
    "fill-duo": mo(0.4, net("khung", KHUNG, 2) + dong(2) + net("mui", MUI, 2)) + net("tich", TICH),
  },
};
