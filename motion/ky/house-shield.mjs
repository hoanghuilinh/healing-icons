import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { veKhien, hoKhien } from "./file-shield.mjs";
// Nhà khuyết góc tách bốn phần: mái, tường trái (co quanh y 14), mẩu tường phải, nền. Mái cúi quanh vai trái: vai trái hạ sâu, vai phải hạ vừa để không chạm đỉnh khiên.
const MAI = "M3.6667 8.9947c0-.416.1947-.8093.5267-1.0613l7-5.32a1.3333 1.3333 0 0 1 1.6133 0l7 5.32c.332.252.5267.6453.5267 1.0613", TRAI = "M3.6667 8.9947V18.6667", PHAI = "M20.3333 8.9947V10.4752", NEN = "M3.6667 18.6667V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H11.9399";
const KM = "M13.4121 1.8175C12.5777 1.1821 11.4225 1.1832 10.5884 1.8171L3.5888 7.1368C3.0079 7.5779 2.6667 8.2649 2.6667 8.9947V10.1333H4V12.8H17.3333V12.2667H21.3333V8.9947C21.3333 8.2667 20.9931 7.5787 20.4117 7.1372Z", KT = "M2.6667 9.3333H20V18.9333H2.6667z", KN = "M2.6667 18.1333V19C2.6667 21.0256 4.3077 22.6667 6.3333 22.6667H16V16H4V18.1333z";
// Chỗ khuyết sẵn của hình gốc, là lỗ đứng yên theo nhà.
const KHUYET = den("nha", "M22.6667 11.9467V11.9473H21.3333L20.5749 11.6026C19.786 11.2438 18.8796 11.2442 18.0907 11.603L14.4281 13.2679C13.3535 13.7551 12.6667 14.8272 12.6667 16.0001V19.9207C12.6667 21.0205 13.0256 21.93 13.5308 22.6667V25.3333H25.3333V11.9467z");
const KHUYETN = den("nha", "M20.0872 11.4298C19.5299 11.2851 18.9408 11.3031 18.3919 11.4845L14.4245 13.2697C13.3544 13.7565 12.6667 14.8239 12.6667 16.0001L12.6745 20.1928C12.6982 20.6081 12.7748 20.9944 12.888 21.3504V25.3333H25.3333V11.4267z");
const HO = hoKhien(19.3333, 14.3333, "khien", 0.16);
const DUR = 900, T = 345, V = -0.2133;
// Mức núp: 0 đứng, 1 núp hẳn.
const NUP = [[245, "L", 0], [405, "S", 1], [500, "L", 1], [690, "G", -.1], [820, "G", 0]], moc = (f) => NUP.map(([t, e, v]) => `${t}${e} ${+f(v).toFixed(4)}`).join();
const HT = 3.0667, HP = .8, GOC = Math.asin((HT - HP) / 16.6667) * 180 / Math.PI, LUI = -.9333;
const lui = { tx: moc((v) => LUI * v) };
const khung = net("trai", TRAI) + net("phai", PHAI) + net("mai", MAI) + net("nen", NEN);
export default {
  y: "Khiên thu nhỏ hạ thấp ngả ra sau rồi giơ phắt lên chắn và dừng gấp, nhà thụp người cúi mái lùi về sau khiên mà núp, hết đòn thì khiên hạ và mái đứng dậy",
  spec: spec(DUR, {
    khien: { o: "19.3333 19.1333", r: `150O 17, 190L 17, ${T}F -4, ${T + 60}O 1, ${T + 120}G 0`, s: `150O .8, 190L .8, ${T}F 1.02, 500L 1.02, 670G .97, 800G 1`, tx: `2L ${V}, 190L ${V}, ${T}F -.5333, 500L -.5333, 670G ${V}, 898L ${V}, 899L 0`, ty: `2L ${V}, 150O .7333, 190L .7333, ${T}F -.3333, 500L -.3333, 670G ${V}, 898L ${V}, 899L 0` },
    mai: { o: "3.6667 8.9947", r: moc((v) => -GOC * v), ty: moc((v) => HT * v), ...lui },
    trai: { o: "3.6667 18.6667", sy: moc((v) => 1 - (HT * v) / 9.672), ...lui },
    phai: { o: "20.3333 8.9947", r: moc((v) => -GOC * v), d: moc((v) => Math.max(0, .645 * HP * v)), ty: moc((v) => HP * v), tx: moc((v) => (LUI - .12) * v) },
    nen: { o: "12 18.6667", ...lui },
    nha: { o: "12 18.6667", ...lui },
  }, { tron: true }),
  ve: {
    outline: khung + veKhien(19.3333, 14.3333, 2),
    "outline-duo": khoet(KHUYETN + HO, mo(0.3, mang("mai", MAI + "V12.2667H4.5333z", 2), mang("trai", "M3.6667 8.9333H20V18.9333H3.6667z", 2), mang("nen", "M3.6667 18.6667V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H16V16H3.6667z", 2))) + khung + veKhien(19.3333, 14.3333, 1),
    fill: khoet(KHUYET + HO, mang("trai", KT) + mang("mai", KM) + mang("nen", KN)) + veKhien(19.3333, 14.3333, 2),
    "fill-duo": khoet(KHUYET + HO, mo(0.4, mang("trai", KT, 2), mang("mai", KM, 2), mang("nen", KN, 2))) + veKhien(19.3333, 14.3333, 1),
  },
};
