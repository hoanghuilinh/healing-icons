import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { DAU, DIA, canh, doi } from "./arrow-rotate-anticlockwise-check.mjs";
const TREN = "M14.127 3.874A7.252 7.252 0 0 0 2.29 6.25", DUOI = "M6.452 15.79a7.25 7.25 0 0 0 9.337-9.337", VACH = "M16 2L2 16";
// Bản tô lúc nghỉ dùng hình gốc.
const TRENT = "M14.657 3.343A7.95 7.95 0 0 0 9 1a7.97 7.97 0 0 0-6.263 3.03l-.115-.828a.744.744 0 0 0-.845-.64.75.75 0 0 0-.64.846l.408 2.945a.75.75 0 0 0 .846.64l2.943-.407A.75.75 0 0 0 5.13 5.1l-1.456.202A6.46 6.46 0 0 1 9 2.5a6.46 6.46 0 0 1 4.596 1.904.75.75 0 1 0 1.06-1.06Z", DUOIT = "M9 17c-.967 0-1.913-.17-2.811-.508a.75.75 0 1 1 .527-1.404 6.508 6.508 0 0 0 8.371-8.372.75.75 0 0 1 1.405-.527A8 8 0 0 1 17 9c0 4.411-3.589 8-8 8";
// Vạch rút lên thì hai nửa vòng mọc nối lại thành mũi tên vòng liền; vạch chém xuống thì đứt ra như cũ.
const NOI1 = "M15.789 6.453A7.25 7.25 0 0 0 14.127 3.874", NOI2 = "M6.452 15.79A7.25 7.25 0 0 1 1.853 10.227";
const vong = (c, nghi = net("yen", TREN, c) + net("yen", DAU, c) + net("vong", DUOI, c)) => nghi + net("tren", TREN, c, AN) + canh(DAU, c) + net("noi1", NOI1, c, AN) + net("noi2", NOI2, c, AN);
const to = (c) => mang("yen", TRENT, c) + mang("vong", DUOIT, c);
// Khe hở ở nền: dải rộng 2,25 nằm một bên vạch, dài ngắn cùng vạch.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="2.25" stroke-linecap="round" d="M16.7955 2.7955L2.7955 16.7955"/>';
const o = "9 9", r = "115G 13, 365F -42, 540O 5, 710G 0", s = "130O .95, 375L .95, 540G 1", op = doi(715);
export default {
  y: "Mũi tên vòng lùi lấy đà rồi vừa chạy tới thì vạch chéo chém xuống chặn ngay trước mũi, vòng khựng lại, giật ngược rồi về chỗ",
  spec: spec(820, {
    vong: { o, r, s }, yen: { o, r, s, op: op.yen }, canh: { o, r, s, op: op.dong, d: "130O .24, 375L .24, 520O 0" },
    // Nửa trên rút đầu lại một chút lúc vòng giật ngược, để không thò sang bên kia vạch.
    tren: { o, r, s, op: op.dong, d: "405L 0, 455O -.07, 540L -.07, 710G 0" }, nen: { o, s },
    vach: { o, d: "160G .4, 265L .4, 365F 0", tx: "160G .4, 265L .4, 365F -.3, 415O -.6, 620G 0", ty: "160G -.4, 265L -.4, 365F .3, 415O .6, 620G 0" },
    noi1: { o, r, s, d: "0L 1, 8L 1, 75O 0, 392L 0, 428L 1", op: "0L 0, 8L 0, 9L 1, 428L 1, 429L 0" },
    noi2: { o, r, s, d: "0L 1, 62L 1, 170O 0, 345L 0, 405L 1", op: "0L 0, 62L 0, 63L 1, 405L 1, 406L 0" },
  }, { tron: true }),
  ve: {
    outline: vong(1) + net("vach", VACH, 2),
    "outline-duo": khoet(KHE, mang("nen", DIA, 2, 'opacity=".3"')) + vong(1) + net("vach", VACH),
    fill: vong(1, to(1)) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, vong(2, to(2))) + net("vach", VACH),
  },
};
