import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { veKhien, hoKhien } from "./file-shield.mjs";
// Nhà khuyết góc tách bốn phần: mái, tường trái (co quanh y 14), mẩu tường phải, nền. Mái cúi quanh vai trái: vai trái hạ sâu, vai phải hạ vừa để không chạm đỉnh khiên.
const MAI = "M2.75 6.746c0-.312.146-.607.395-.796l5.25-3.99a1 1 0 0 1 1.21 0l5.25 3.99c.249.189.395.484.395.796", TRAI = "M2.75 6.746V14", PHAI = "M15.25 7.8564V6.746", NEN = "M2.75 14V14.25C2.75 15.354 3.645 16.25 4.75 16.25H8.9549";
const KM = "M10.0591 1.3631C9.4333 .8866 8.5669 .8874 7.9413 1.3628L2.6916 5.3526C2.2559 5.6834 2 6.1987 2 6.746V7.6H3V9.6H15V7.6H16V6.746C16 6.2 15.7448 5.684 15.3088 5.3529Z", KT = "M2 7H15V14.2H2z", KP = "M13 7H16V9.2H13z", KN = "M2 13.6V14.25C2 15.7692 3.2308 17 4.75 17H12V12H3V13.6z";
// Chỗ khuyết sẵn của hình gốc, là lỗ đứng yên theo nhà.
const KHUYET = den("nha", "M17 8.96V8.9605H16L15.4312 8.70193C14.8395 8.43286 14.1597 8.43316 13.568 8.70223L10.8211 9.9509C10.0151 10.3163 9.5 11.1204 9.5 12.0001V14.9405C9.5 15.7654 9.76919 16.4475 10.1481 17V19H19V8.96z");
const KHUYETN = den("nha", "M15.0654 8.57236C14.6474 8.46383 14.2056 8.47732 13.7939 8.61338L10.8184 9.95225C10.0158 10.3174 9.50003 11.1179 9.5 12.0001L9.50586 15.1446C9.52363 15.4561 9.58113 15.7458 9.66602 16.0128V19H19V8.57z");
const HO = hoKhien(14.5, 10.75, "khien", 0.12);
const DUR = 900, T = 345, V = -0.16;
// Mức núp: 0 đứng, 1 núp hẳn.
const NUP = [[245, "L", 0], [405, "S", 1], [500, "L", 1], [690, "G", -.1], [820, "G", 0]], moc = (f) => NUP.map(([t, e, v]) => `${t}${e} ${+f(v).toFixed(4)}`).join();
const HT = 2.5, HP = 1, GOC = Math.asin((HT - HP) / 12.5) * 180 / Math.PI, LUI = -.7;
const lui = { tx: moc((v) => LUI * v) };
const khung = net("trai", TRAI) + net("phai", PHAI) + net("mai", MAI) + net("nen", NEN);
export default {
  y: "Khiên thu nhỏ hạ thấp ngả ra sau rồi giơ phắt lên chắn và dừng gấp, nhà thụp người cúi mái lùi về sau khiên mà núp, hết đòn thì khiên hạ và mái đứng dậy",
  spec: spec(DUR, {
    khien: { o: "14.5 14.35", r: `150O 17, 190L 17, ${T}F -4, ${T + 60}O 1, ${T + 120}G 0`, s: `150O .8, 190L .8, ${T}F 1.02, 500L 1.02, 670G .97, 800G 1`, tx: `2L ${V}, 190L ${V}, ${T}F -.4, 500L -.4, 670G ${V}, 898L ${V}, 899L 0`, ty: `2L ${V}, 150O .55, 190L .55, ${T}F -.25, 500L -.25, 670G ${V}, 898L ${V}, 899L 0` },
    mai: { o: "2.75 6.746", r: moc((v) => -GOC * v), ty: moc((v) => HT * v), ...lui },
    trai: { o: "2.75 14", sy: moc((v) => 1 - (HT * v) / 7.254), ...lui },
    phai: { o: "15.25 7.8564", d: moc((v) => Math.max(0, .855 * v)), ty: moc((v) => .05 * v), tx: moc((v) => (LUI - .06) * v) },
    phaik: { o: "15.25 7.8564", ty: moc((v) => HP * v), tx: moc((v) => (LUI - .06) * v) },
    nen: { o: "9 14", ...lui },
    nha: { o: "9 14", ...lui },
  }, { tron: true }),
  ve: {
    outline: khung + veKhien(14.5, 10.75, 2),
    "outline-duo": khoet(KHUYETN + HO, mo(0.3, mang("mai", MAI + "L14.9 9.2H3.4z", 2), mang("trai", "M2.75 6.7H15V14.2H2.75z", 2), mang("phaik", "M13 6.746H15.25V9H13z", 2), mang("nen", "M2.75 14V14.25C2.75 15.354 3.645 16.25 4.75 16.25H12V12H2.75z", 2))) + khung + veKhien(14.5, 10.75, 1),
    fill: khoet(KHUYET + HO, mang("trai", KT) + mang("mai", KM) + mang("phaik", KP) + mang("nen", KN)) + veKhien(14.5, 10.75, 2),
    "fill-duo": khoet(KHUYET + HO, mo(0.4, mang("trai", KT, 2), mang("mai", KM, 2), mang("phaik", KP, 2), mang("nen", KN, 2))) + veKhien(14.5, 10.75, 1),
  },
};
