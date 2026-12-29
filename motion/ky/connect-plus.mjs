import { spec, net, mang, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
const tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
// Nút đặc kèm một mẩu gốc dây, để chỗ dây cắm vào nút sắc như hình gốc.
const DUOI = "M6.515 10.425A3 3 0 1 0 7.575 11.485L8 11.06 6.94 10Z", TREN = "M11.485 7.575A3 3 0 1 0 10.425 6.515L10 6.94 11.06 8Z", NUT = "M5 8C3.346 8 2 6.654 2 5s1.346-3 3-3 3 1.346 3 3-1.346 3-3 3m0-4.5c-.827 0-1.5.673-1.5 1.5S4.173 6.5 5 6.5 6.5 5.827 6.5 5 5.827 3.5 5 3.5";
const CONG = "M13 10.5V15.5M15.5 13H10.5";
const DUR = 860, NOI = "M6.5907 11.4093L11.4095 6.5905", DO = 180 / Math.PI;
// Nút trên bị đẩy lên, nút dưới bị đẩy sang trái, đối xứng qua đường chéo nên dây luôn nghiêng đúng 45 độ.
const DAY = (d) => `255L 0, 405S ${d}, 455L ${d}, 600F ${-d * 0.06}, 680O ${-d * 0.12}, 800G 0`;
const LEN = track("tx", DAY(1.65), DUR), DAT = track("tx", DAY(0.55), DUR);
// Dây chỉ dài ra dọc theo chính nó (viết bằng quay, xiên, co), nên nét không đổi độ dày; 5.879 là nửa dây kể cả đầu tròn, tính theo trục x và y.
const day = net("day", NOI);
export default {
  y: "Dấu cộng lùi vào góc vặn ngược rồi xoay bật vào chỗ nút thứ tư, đẩy hai nút dạt ra làm dây nối giật căng, nút thứ ba dạt theo trễ hơn, rồi cả mạng về chỗ",
  spec: spec(DUR, {
    cong: { o: "13 13", deu: 90, r: "140O -28, 175G -28, 390S 95, 440G 97, 560G 88.5, 700G 90", s: "140O .84, 175G .84, 320S 1.16, 400G 1.08, 445G 1.08, 580G .97, 710G 1", tx: "140O .6, 175G .6, 330S -.15, 580G 0", ty: "140O .6, 175G .6, 330S -.15, 580G 0" },
    tren: { o: "13 5", tx: DAY(0.55), ty: DAY(-1.65) },
    duoi: { o: "5 13", tx: DAY(-1.65), ty: DAY(0.55) },
    day: khung(DUR, "9 9", undefined, (t) => { const u = tai(LEN, t), v = tai(DAT, t), s = 1 + (u + v) / 5.879, a = (1 + s) / 2, b = (1 - s) / 2, sx = Math.hypot(a, b); return { tx: (v - u) / 2, ty: (v - u) / 2, r: Math.atan2(b, a) * DO, k: Math.atan((b * (1 + s)) / s) * DO, sx, sy: s / sx }; }, [255, 405, 455, 560, 570, 580, 588, 592, 595, 597, 598.5, 599.5, 600, 602, 605, 680, 800]),
    nut: { o: "5 5", tx: "310L 0, 460S -1.1, 500L -1.1, 650G .1, 800G 0", ty: "310L 0, 460S -1.1, 500L -1.1, 650G .1, 800G 0" },
  }, { tron: true }),
  ve: {
    outline: day + net("duoi", tron(5, 13, 2.25)) + net("tren", tron(13, 5, 2.25)) + net("nut", tron(5, 5, 2.25)) + net("cong", CONG, 2),
    "outline-duo": mang("duoi", tron(5, 13, 2.25), 2, 'opacity=".3"') + mang("tren", tron(13, 5, 2.25), 2, 'opacity=".3"') + day + net("duoi", tron(5, 13, 2.25)) + net("tren", tron(13, 5, 2.25)) + net("nut", tron(5, 5, 2.25)) + net("cong", CONG),
    fill: day + mang("duoi", DUOI) + mang("tren", TREN) + mang("nut", NUT) + net("cong", CONG, 2),
    "fill-duo": day + mang("duoi", DUOI) + mang("tren", TREN) + mang("nut", tron(5, 5, 3), 2, 'opacity=".4"') + net("cong", CONG),
  },
};
