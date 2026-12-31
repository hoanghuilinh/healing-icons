import { spec, net, mang, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
const tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
// Nút đặc kèm một mẩu gốc dây, để chỗ dây cắm vào nút sắc như hình gốc.
const DUOI = "M8.6867 13.9A4 4 0 1 0 10.1 15.3133L10.6667 14.7467 9.2533 13.3333Z", TREN = "M15.3133 10.1A4 4 0 1 0 13.9 8.6867L13.3333 9.2533 14.7467 10.6667Z", NUT = "M6.6667 10.6667C4.4613 10.6667 2.6667 8.872 2.6667 6.6667s1.7947-4 4-4 4 1.7947 4 4-1.7947 4-4 4m0-6c-1.1027 0-2 .8973-2 2S5.564 8.6667 6.6667 8.6667 8.6667 7.7693 8.6667 6.6667 7.7693 4.6667 6.6667 4.6667";
const CONG = "M17.3333 14V20.6667M20.6667 17.3333H14";
const DUR = 860, NOI = "M8.7876 15.2124L15.2127 8.7873", DO = 180 / Math.PI;
// Nút trên bị đẩy lên, nút dưới bị đẩy sang trái, đối xứng qua đường chéo nên dây luôn nghiêng đúng 45 độ.
const DAY = (d) => `255L 0, 405S ${d}, 455L ${d}, 600F ${-d * 0.06}, 680O ${-d * 0.12}, 800G 0`;
const LEN = track("tx", DAY(2.2), DUR), DAT = track("tx", DAY(0.7333), DUR);
// Dây chỉ dài ra dọc theo chính nó (viết bằng quay, xiên, co), nên nét không đổi độ dày; 5.879 là nửa dây kể cả đầu tròn, tính theo trục x và y.
const day = net("day", NOI);
export default {
  y: "Dấu cộng lùi vào góc vặn ngược rồi xoay bật vào chỗ nút thứ tư, đẩy hai nút dạt ra làm dây nối giật căng, nút thứ ba dạt theo trễ hơn, rồi cả mạng về chỗ",
  spec: spec(DUR, {
    cong: { o: "17.3333 17.3333", deu: 90, r: "140O -28, 175G -28, 390S 95, 440G 97, 560G 88.5, 700G 90", s: "140O .84, 175G .84, 320S 1.16, 400G 1.08, 445G 1.08, 580G .97, 710G 1", tx: "140O .8, 175G .8, 330S -.2, 580G 0", ty: "140O .8, 175G .8, 330S -.2, 580G 0" },
    tren: { o: "17.3333 6.6667", tx: DAY(0.7333), ty: DAY(-2.2) },
    duoi: { o: "6.6667 17.3333", tx: DAY(-2.2), ty: DAY(0.7333) },
    day: khung(DUR, "12 12", undefined, (t) => { const u = tai(LEN, t), v = tai(DAT, t), s = 1 + (u + v) / 7.8387, a = (1 + s) / 2, b = (1 - s) / 2, sx = Math.hypot(a, b); return { tx: (v - u) / 2, ty: (v - u) / 2, r: Math.atan2(b, a) * DO, k: Math.atan((b * (1 + s)) / s) * DO, sx, sy: s / sx }; }, [255, 405, 455, 560, 570, 580, 588, 592, 595, 597, 598.5, 599.5, 600, 602, 605, 680, 800]),
    nut: { o: "6.6667 6.6667", tx: "310L 0, 460S -1.4667, 500L -1.4667, 650G .1333, 800G 0", ty: "310L 0, 460S -1.4667, 500L -1.4667, 650G .1333, 800G 0" },
  }, { tron: true }),
  ve: {
    outline: day + net("duoi", tron(6.6667, 17.3333, 3)) + net("tren", tron(17.3333, 6.6667, 3)) + net("nut", tron(6.6667, 6.6667, 3)) + net("cong", CONG, 2),
    "outline-duo": mang("duoi", tron(6.6667, 17.3333, 3), 2, 'opacity=".3"') + mang("tren", tron(17.3333, 6.6667, 3), 2, 'opacity=".3"') + day + net("duoi", tron(6.6667, 17.3333, 3)) + net("tren", tron(17.3333, 6.6667, 3)) + net("nut", tron(6.6667, 6.6667, 3)) + net("cong", CONG),
    fill: day + mang("duoi", DUOI) + mang("tren", TREN) + mang("nut", NUT) + net("cong", CONG, 2),
    "fill-duo": day + mang("duoi", DUOI) + mang("tren", TREN) + mang("nut", tron(6.6667, 6.6667, 4), 2, 'opacity=".4"') + net("cong", CONG),
  },
};
