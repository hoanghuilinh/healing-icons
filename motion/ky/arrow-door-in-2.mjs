import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { chia } from "./link-2-slash.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { canhCua, khungCua, vienCanh, ruotCanh } from "./arrow-door-in.mjs";
// Cửa có bản lề bên trái, cánh mở về phía mắt (mép tự do hạ xuống cả trên lẫn dưới). Dùng chung với arrow-door-out-2 (khung khác vài phần mười ở hai đầu hở).
export const CUA2 = { x: 2.3333, tren: 3.6667, duoi: 17.6667, rong: 11.3333, sau: [7, 7], nghi: 9.6667, bo: [0, 1.3333, 0.6667, 1.3333], lui: [1, 1.4] };
export const TEN2 = { chop: [13.6667, 11], canh: [[17.3333, 7.3333], [17.3333, 14.6667]], duoi: [21.6667, 11] };
const DK = 21.4, DD = 3.3, L = 9.2;
/** Cả cửa. canh: mốc x của mép cánh; rut: hai đầu khung hở rút lại (đơn vị); dich: dời cả cửa. Ngưỡng cửa (`kn`) luôn dừng đúng mép cánh. */
export const cua2 = (dur, { canh, rut, dich = {} }) => {
  const X = doc("tx", `0L ${CUA2.nghi}, ${canh}`, dur), D = ["tx", "ty"].map((c) => (dich[c] ? doc(c, dich[c], dur) : () => 0)), op = yenDong(dur), nen = khungCua(dur, dich);
  return { ...canhCua(dur, CUA2, canh, dich), kt: khungCua(dur, dich, rut, DK), kd: khungCua(dur, dich, rut, DD), nen, kny: { ...nen, op: op.yen }, kn: { ...khung(dur, "12 12", undefined, (t) => ({ tx: D[0](t), ty: D[1](t), d: (1 - (12.2 - X(t)) / L) / 1.01 })), op: op.dong } };
};
/** Bốn style. tren, duoi: hai nét khung có đầu hở (bắt đầu ở phía bản lề và ở x = 12); ten(c): mũi tên. */
export const veCua2 = (tren, duoi, ten) => {
  const Y = "M2.792 4 9.1173 8.6C9.4627 8.8507 9.6667 9.252 9.6667 9.6787V21.6907C9.6667 22.236 9.048 22.5507 8.608 22.2293L2.8827 18.0653C2.5373 17.8147 2.3333 17.4133 2.3333 16.9867V8", kh = net("kt", chia(tren)) + net("kd", chia(duoi)) + net("kny", "M12.2 17.6667H9.6667") + net("kn", `M12.2 17.6667H${(12.2 - L).toFixed(4)}`, 1, AN), vien = vienCanh(CUA2, Y), ruot = (c) => ruotCanh(CUA2, c);
  return {
    outline: kh + vien + ten(2),
    "outline-duo": mo(0.3, ruot(2)) + vien + kh + ten(1),
    fill: ruot(1) + vien + kh + ten(2),
    "fill-duo": mang("nen", "M12.3333 18.6667H3.6667C2.3803 18.6667 1.3333 17.6197 1.3333 16.3333V5C1.3333 3.7136 2.3803 2.6667 3.6667 2.6667H12.3333C13.6197 2.6667 14.6667 3.7136 14.6667 5V16.3333C14.6667 17.6197 13.6197 18.6667 12.3333 18.6667Z", 2, 'opacity="0.4"') + mang("nen", "M1.3333 12V4.976C1.3333 4.3451 1.6823 3.7761 2.2448 3.4903C2.45 3.385 2.68 3.33 2.9 3.34V12Z") + ruot(1)
      + vien.replace(net("canh", Y), mang("canh", "M9.7057 7.7917 3.9805 3.6283C3.4701 3.2572 2.8048 3.2037 2.2448 3.4903 1.6823 3.7761 1.3333 4.3451 1.3333 4.976V16.9864C1.3333 17.7312 1.6927 18.4369 2.2943 18.8737L8.0195 23.0384C8.3112 23.2507 8.6536 23.3587 8.9987 23.3587 9.2565 23.3587 9.5156 23.2981 9.7565 23.1757 10.3177 22.8899 10.6667 22.3209 10.6667 21.6907V9.6783C10.6667 8.9341 10.3073 8.2285 9.7057 7.7917Z")) + ten(1),
  };
};
const DUR = 900;
export default {
  y: "Mũi tên lùi lấy đà rồi lao vào húc thẳng mép cửa, cánh cửa bị đập văng quanh bản lề, cả khung giật theo, rồi cánh cửa dội bật lại xua mũi tên lùi ra ngoài, chao một nhịp và đứng yên",
  spec: spec(DUR, {
    ...tenKeo(DUR, TEN2, { mui: "165S -2.4, 195L -2.4, 350F 4.6, 385O 5, 440L 5, 575G -1.1, 740G 0", duoi: "165S -1.1, 205L -1.1, 370F 3.4, 415O 4, 450L 4, 595G -.7, 760G 0", lech: "334L 0, 404O 1.15, 460L 1.15, 620G -.1, 780G 0", cup: "205L 0, 310S 14, 460L 14, 580S 0" }),
    ...cua2(DUR, { canh: "334L 9.6667, 388O 6, 450L 6.1, 600G 10.7, 740G 9.1, 860G 9.6667", rut: "215L 0, 300S .95, 480L .95, 600S 0", dich: { tx: "334L 0, 404O -.8, 460L -.8, 620G .3, 780G 0", ty: "334L 0, 404O -1.15, 460L -1.15, 620G .1, 780G 0" } }),
  }, { tron: true }),
  ve: veCua2("M2.3333 8V5C2.3333 4.264 2.9307 3.6667 3.6667 3.6667H12.3333C13.0693 3.6667 13.6667 4.264 13.6667 5V6", "M12 17.6667H12.3333C13.0693 17.6667 13.6667 17.0693 13.6667 16.3333V15.6667", (c) => veTen(TEN2, c)),
};
