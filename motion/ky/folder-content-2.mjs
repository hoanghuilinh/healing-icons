import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { viTri, rac, neVat, YEN, DONG } from "./file-pointer.mjs";
const BIA = "M12.1653 7.6667H18.3333C19.8067 7.6667 21 8.86 21 10.3333V17C21 18.4733 19.8067 19.6667 18.3333 19.6667H5.6667C4.1933 19.6667 3 18.4733 3 17V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667H7.9547C8.82 3.6667 9.632 4.0867 10.1307 4.7933L12.1653 7.6667Z", GIAY = "M7.9547 3.6667H18.3333C19.8067 3.6667 21 4.86 21 6.3333V10.3333";
// Tờ giấy trọn vẹn khuất sau bìa: góc trên trái nằm khuất sau tai bìa, chỉ thấy khi giấy ló lên. Hai cạnh giấy mọc dài đúng tới mép bìa.
const TREN = "M13 3.6667H8C6.5267 3.6667 5.3333 4.86 5.3333 6.3333V19", PHAI = "M13 3.6667H18.3333C19.8067 3.6667 21 4.86 21 6.3333V17";
const BIAT = "M18.3333 6.6667H12.6826L10.9479 4.216C10.2612 3.2453 9.1426 2.6667 7.9546 2.6667H5.6666C3.6439 2.6667 1.9999 4.3107 1.9999 6.3334V17C1.9999 19.0227 3.6439 20.6667 5.6666 20.6667H18.3333C20.356 20.6667 22 19.0227 22 17V10.3333C22 8.3106 20.356 6.6666 18.3333 6.6666Z";
const GIAYD = "M10.9473 4.8829C10.2608 3.9104 9.144 3.3333 7.9547 3.3333H19C21.0256 3.3333 22.6667 4.9744 22.6667 7V11C22.6667 8.9744 21.0256 7.3333 19 7.3333H12.6825L10.9473 4.8829Z", GIAYK = "M8.3333 3.3333H19C21.0256 3.3333 22.6667 4.9744 22.6667 7V16.8H4.6667V7C4.6667 4.9744 6.3077 3.3333 8.3333 3.3333Z";
const BIAD = "M1.3333 7C1.3333 4.9744 2.9744 3.3333 5 3.3333H7.9547C9.144 3.3333 10.2608 3.9104 10.9473 4.8829L12.6825 7.3333H19C21.0256 7.3333 22.6667 8.9744 22.6667 11V17C22.6667 19.0256 21.0256 20.6667 19 20.6667H5C2.9744 20.6667 1.3333 19.0256 1.3333 17V7Z";
/** giay: tờ giấy sau bìa; bia: tấm bìa (gốc giữa đáy). */
export const loGiay = (dur, { giay, bia }) => {
  const G = { o: "13 15", ...giay }, B = { o: "12 20.6667", ...bia }, Mb = viTri(dur, B), K = rac(BIA).P.filter((_, i) => i % 3 === 0), vat = (t) => { const k = K.map(Mb(t)); return [[...k, k[0]]]; }, op = DONG(dur);
  const canh = (duong) => ({ ...G, ...neVat(dur, { o: G.o, M: viTri(dur, G), duong, vat, cach: 0.35, v: 5 }), op });
  return { yen: { o: G.o, op: YEN(dur) }, giay: { ...G, op }, gt: canh(TREN), gp: canh(PHAI), bia: B };
};
const giayN = (c) => net("yen", GIAY, c) + net("gt", chia(TREN), c, AN) + net("gp", chia(PHAI), c, AN), DUR = 960;
export default {
  y: "Bìa hít vào cho giấy thụt xuống, tờ giấy ló đầu nghiêng ngó sang trái một cái, rụt xuống rồi rướn cao hẳn lên ngó sang phải, mỗi lần giấy ló bìa lại phồng miệng thấp xuống, rồi giấy lặn êm vào sau bìa",
  spec: spec(DUR, loGiay(DUR, {
    giay: { ty: "90O .5, 260G -1.1, 345G .3, 540G -1.7, 640L -1.7, 800G .3, 900G 0", r: "90L 0, 260G -4, 345G -1, 540G 6, 640L 6, 800G 0" },
    bia: { ty: "90O -.4, 260G .9, 345G .1, 540G 1.9, 640L 1.9, 800G -.2, 900G 0", sy: "90O 1.03, 260G .95, 345G 1.01, 540G .88, 640L .88, 800G 1.02, 900G 1", sx: "90L 1, 260G 1.03, 345G 1.005, 540G 1.055, 640L 1.055, 800G 1" },
  }), { tron: true }),
  ve: {
    outline: giayN(2) + net("bia", BIA),
    "outline-duo": mang("bia", BIA, 2, 'opacity=".3"') + giayN(1) + net("bia", BIA),
    fill: giayN(2) + mang("bia", BIAT),
    "fill-duo": mang("yen", GIAYD) + khoet(den("bia", BIAD) + netDen("bia", "M22.6667 11.4V17", 0.5), mang("giay", GIAYK, 1, AN)) + mang("bia", BIAD, 2, 'opacity=".4"'),
  },
};
