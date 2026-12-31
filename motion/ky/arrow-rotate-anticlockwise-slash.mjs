import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { DAU, DIA, canh, doi } from "./arrow-rotate-anticlockwise-check.mjs";
const TREN = "M18.836 5.1653A9.6693 9.6693 0 0 0 3.0533 8.3333", DUOI = "M8.6027 21.0533a9.6667 9.6667 0 0 0 12.4493-12.4493", VACH = "M21.3333 2.6667L2.6667 21.3333";
// Bản tô lúc nghỉ dùng hình gốc.
const TRENT = "M19.5427 4.4573A10.6 10.6 0 0 0 12 1.3333a10.6267 10.6267 0 0 0-8.3507 4.04l-.1533-1.104a.992.992 0 0 0-1.1267-.8533 1 1 0 0 0-.8533 1.128l.544 3.9267a1 1 0 0 0 1.128.8533l3.924-.5427A1 1 0 0 0 6.84 6.8l-1.9413.2693A8.6133 8.6133 0 0 1 12 3.3333a8.6133 8.6133 0 0 1 6.128 2.5387 1 1 0 1 0 1.4133-1.4133Z", DUOIT = "M12 22.6667c-1.2893 0-2.5507-.2267-3.748-.6773a1 1 0 1 1 .7027-1.872 8.6773 8.6773 0 0 0 11.1613-11.1627 1 1 0 0 1 1.8733-.7027A10.6667 10.6667 0 0 1 22.6667 12c0 5.8813-4.7853 10.6667-10.6667 10.6667";
// Vạch rút lên thì hai nửa vòng mọc nối lại thành mũi tên vòng liền; vạch chém xuống thì đứt ra như cũ.
const NOI1 = "M21.052 8.604A9.6667 9.6667 0 0 0 18.836 5.1653", NOI2 = "M8.6027 21.0533A9.6667 9.6667 0 0 1 2.4707 13.636";
const vong = (c, nghi = net("yen", TREN, c) + net("yen", DAU, c) + net("vong", DUOI, c)) => nghi + net("tren", TREN, c, AN) + canh(DAU, c) + net("noi1", NOI1, c, AN) + net("noi2", NOI2, c, AN);
const to = (c) => mang("yen", TRENT, c) + mang("vong", DUOIT, c);
// Khe hở ở nền: dải rộng 2,25 nằm một bên vạch, dài ngắn cùng vạch.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" d="M22.394 3.7273L3.7273 22.394"/>';
const o = "12 12", r = "115G 13, 365F -42, 540O 5, 710G 0", s = "130O .95, 375L .95, 540G 1", op = doi(715);
export default {
  y: "Mũi tên vòng lùi lấy đà rồi vừa chạy tới thì vạch chéo chém xuống chặn ngay trước mũi, vòng khựng lại, giật ngược rồi về chỗ",
  spec: spec(820, {
    vong: { o, r, s }, yen: { o, r, s, op: op.yen }, canh: { o, r, s, op: op.dong, d: "130O .24, 375L .24, 520O 0" },
    // Nửa trên rút đầu lại một chút lúc vòng giật ngược, để không thò sang bên kia vạch.
    tren: { o, r, s, op: op.dong, d: "405L 0, 455O -.07, 540L -.07, 710G 0" }, nen: { o, s },
    vach: { o, d: "160G .4, 265L .4, 365F 0", tx: "160G .5333, 265L .5333, 365F -.4, 415O -.8, 620G 0", ty: "160G -.5333, 265L -.5333, 365F .4, 415O .8, 620G 0" },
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
