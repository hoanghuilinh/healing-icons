import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { VACH, chemXich, dai, an, chia } from "./link-2-slash.mjs";
import { VIEN, TO, TOD } from "./shield-alert.mjs";
const DUR = 880, A = 250, B = 375, V = chemXich(DUR, 0.6, A, B);
const TREN = "M14.493 3.508L9.305 1.848C9.106 1.785 8.893 1.785 8.695 1.848L3.445 3.528C3.031 3.66 2.75 4.045 2.75 4.48V11C2.75 12.101 3.368 13.029 4.216 13.784", TREN2 = "C4.993 14.4747 5.9619 15.0205 6.8243 15.421C7.61 15.781 8.311 16.0317 8.692 16.155", DUOI = "M6.8253 15.417C7.61 15.781 8.311 16.0317 8.692 16.155C8.895 16.2209 9.105 16.2209 9.308 16.155C10.566 15.748 15.25 14.03 15.25 11V6.9922";
// Hai nửa toác ra quanh góc dưới trái, chỗ lưỡi chém tới sau cùng, như khúc gỗ bị bổ từ trên xuống.
const BL = "3.6 14.4", C = V.xuong(5) + 2;
// Lấy đà: khiên nghiêng quanh góc trên phải (chỗ dính vạch) nên phần dời 0,65 và 0,69 đi kèm góc 3,5 độ.
const nua = (goc, x, y, qua) => { const t = C; return { o: BL, r: `25G 0, 190G 3.5, ${t}L 3.5, ${t + 125}O ${goc}, ${t + 145}L ${goc}, 690G ${qua}, 810G 0`, tx: `25G 0, 190G -.645, ${t}L -.645, ${t + 125}O ${x}, ${t + 145}L ${x}, 690G 0`, ty: `25G 0, 190G -.686, ${t}L -.686, ${t + 125}O ${y}, ${t + 145}L ${y}, 690G 0` }; };
const tren = nua(-8, -0.45, -0.15, 0.2), duoi = nua(7, 0.3, 0.1, -0.9);
// Nửa dưới là cả khiên trừ phần trên đường chém; khe hở 1,5 dưới vạch dài ngắn cùng vạch nên khiên liền lại khi vạch rút và bị xẻ khi vạch chém tới.
const manhDuoi = (hinh, id, them = "") => khoet(den("duoi", "M35.6 -19L-19 35.6V-20H35.6z") + dai("khe", -1.6, 2.25) + them, hinh, id);
// Khe phía trên vạch lúc nghỉ nấp dưới vạch; vạch rút thì khe dạt lên cho đoạn vạch còn lại tách hẳn khỏi khiên, chém xong thì khe giữ lại nên hai nửa rời khỏi vạch.
const TRENM = (d) => khoet(den("tren", "M37 -19L-19 37H40V-19z") + dai("khet", 0, 4.5), mang("tren", d, 2), "a");
// Mép nền thò khỏi hai đầu nét của nửa dưới thì vạt đi như hình gốc; góc dưới trái chỉ vạt lúc đã đứt.
const VAT = den("duoi", "M14.71 6.472L15.25 11H17V4H14z") + den("vat", "M6.2824 14.8996C7.3427 15.4644 8.1977 15.9951 8.692 16.155L8 17.5H4V14z");
const LECH = `20L 0, 160G -1.59, ${C}L -1.59, ${C + 80}O -1.06, 560L -1.06, 670G 0`;
const vien = net("yen", TREN) + net("noi", chia(TREN + TREN2), 1, AN) + net("duoi", DUOI);
const dac = (op, d) => mo(op, TRENM(d), manhDuoi(mang("duoi", d, 2), "b"));
export default {
  y: "Vạch rút về góc cho khiên liền lại và nghiêng ra đỡ, rồi vạch chém phập xuống bổ khiên toác làm đôi từ trên, hai nửa há ra quanh góc dưới rồi khép về chỗ",
  spec: spec(DUR, {
    vach: V.vach, tren, duoi, yen: { ...tren, op: V.op.yen },
    noi: V.noi(BL, "tren", an(TREN, TREN2), 5.4, { tre: -16, thu: 26 }), khe: { ...V.khe(BL, "duoi"), d: `20L 0, 185G .486, ${A}L .486, ${B}F 0` },
    khet: { o: BL, up: "tren", d: `20L 0, 185G .54, ${A}O .55, ${B}F 0`, tx: LECH, ty: LECH },
    vat: { o: BL, up: "duoi", op: `0L 1, ${V.len(6.5)}L 1, ${V.len(6.5) + 1}L 0, ${B - 8}L 0, ${B - 7}L 1` },
  }, { tron: true }),
  ve: {
    outline: vien + net("vach", VACH, 2),
    "outline-duo": mo(0.3, TRENM(VIEN), manhDuoi(mang("duoi", VIEN, 2), "b", VAT)) + vien + net("vach", VACH),
    fill: dac(1, TO).replaceAll('data-color="color-2" ', "").replaceAll('style="fill:var(--hi-c2,currentColor)"', 'fill="currentColor"') + net("vach", VACH, 2),
    "fill-duo": dac(0.4, TOD) + net("vach", VACH),
  },
};
