import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { VACH, chemXich, dai, an, chia } from "./link-2-slash.mjs";
import { VIEN, TO, TOD } from "./shield-alert.mjs";
const DUR = 880, A = 250, B = 375, V = chemXich(DUR, 0.6, A, B);
const TREN = "M19.324 4.6773L12.4067 2.464C12.1413 2.38 11.8573 2.38 11.5933 2.464L4.5933 4.704C4.0413 4.88 3.6667 5.3933 3.6667 5.9733V14.6667C3.6667 16.1347 4.4907 17.372 5.6213 18.3787", TREN2 = "C6.6573 19.2996 7.9492 20.0273 9.0991 20.5613C10.1467 21.0413 11.0813 21.3756 11.5893 21.54", DUOI = "M9.1004 20.556C10.1467 21.0413 11.0813 21.3756 11.5893 21.54C11.86 21.6279 12.14 21.6279 12.4107 21.54C14.088 20.9973 20.3333 18.7067 20.3333 14.6667V9.3229";
// Hai nửa toác ra quanh góc dưới trái, chỗ lưỡi chém tới sau cùng, như khúc gỗ bị bổ từ trên xuống.
const BL = "4.8 19.2", C = V.xuong(5) + 2;
// Lấy đà: khiên nghiêng quanh góc trên phải (chỗ dính vạch) nên phần dời 0,65 và 0,69 đi kèm góc 3,5 độ.
const nua = (goc, x, y, qua) => { const t = C; return { o: BL, r: `25G 0, 190G 3.5, ${t}L 3.5, ${t + 125}O ${goc}, ${t + 145}L ${goc}, 690G ${qua}, 810G 0`, tx: `25G 0, 190G -.86, ${t}L -.86, ${t + 125}O ${x}, ${t + 145}L ${x}, 690G 0`, ty: `25G 0, 190G -.9147, ${t}L -.9147, ${t + 125}O ${y}, ${t + 145}L ${y}, 690G 0` }; };
const tren = nua(-8, -0.6, -0.2, 0.2), duoi = nua(7, 0.4, 0.1333, -0.9);
// Nửa dưới là cả khiên trừ phần trên đường chém; khe hở 1,5 dưới vạch dài ngắn cùng vạch nên khiên liền lại khi vạch rút và bị xẻ khi vạch chém tới.
const manhDuoi = (hinh, id, them = "") => khoet(den("duoi", "M47.4667 -25.3333L-25.3333 47.4667V-26.6667H47.4667z") + dai("khe", -2.1333, 3) + them, hinh, id);
// Khe phía trên vạch lúc nghỉ nấp dưới vạch; vạch rút thì khe dạt lên cho đoạn vạch còn lại tách hẳn khỏi khiên, chém xong thì khe giữ lại nên hai nửa rời khỏi vạch.
const TRENM = (d) => khoet(den("tren", "M49.3333 -25.3333L-25.3333 49.3333H53.3333V-25.3333z") + dai("khet", 0, 6), mang("tren", d, 2), "a");
// Mép nền thò khỏi hai đầu nét của nửa dưới thì vạt đi như hình gốc; góc dưới trái chỉ vạt lúc đã đứt.
const VAT = den("duoi", "M19.6133 8.6293L20.3333 14.6667H22.6667V5.3333H18.6667z") + den("vat", "M8.3765 19.8661C9.7903 20.6192 10.9303 21.3268 11.5893 21.54L10.6667 23.3333H5.3333V18.6667z");
const LECH = `20L 0, 160G -2.12, ${C}L -2.12, ${C + 80}O -1.4133, 560L -1.4133, 670G 0`;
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
