import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen, khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
const HOP = "M19.6667 9V17.6667C19.6667 19.14 18.4733 20.3333 17 20.3333H7C5.5267 20.3333 4.3333 19.14 4.3333 17.6667V8.3333";
const TO = "M19.6667 8H4.3333C3.7812 8 3.3333 8.4479 3.3333 9V17.6667C3.3333 19.6888 4.9779 21.3333 7 21.3333H17C19.0221 21.3333 20.6667 19.6888 20.6667 17.6667V9C20.6667 8.4479 20.2188 8 19.6667 8Z";
// Nắp: hình chữ nhật bo góc nghiêng 8,6 độ, bản lề là góc dưới trái. Nghiêng thêm 8,6 độ là đậy khít.
const NAP = (() => { const g = (-8.6003 * Math.PI) / 180, c = Math.cos(g), s = Math.sin(g), p = (x, y) => `${+(x * c - y * s - 0.5552).toFixed(4)} ${+(x * s + y * c + 1.7776).toFixed(4)}`, [x, y, w, h, r, k] = [1.8757, 2.2473, 19.3333, 4.6667, 1.3333, 0.5967]; return `M${p(x + r, y)}L${p(x + w - r, y)}C${p(x + w - k, y)} ${p(x + w, y + k)} ${p(x + w, y + r)}L${p(x + w, y + h - r)}C${p(x + w, y + h - k)} ${p(x + w - k, y + h)} ${p(x + w - r, y + h)}L${p(x + r, y + h)}C${p(x + k, y + h)} ${p(x, y + h - k)} ${p(x, y + h - r)}L${p(x, y + r)}C${p(x, y + k)} ${p(x + k, y)} ${p(x + r, y)}Z`; })();
const NAPF = "m3.4512 9.1491c-1.1341 0-2.1315-.8301-2.306-1.9844l-.2995-1.9772c-.192-1.2728.6868-2.4641 1.9584-2.6569L19.2832.0384c1.2819-.1868 2.4641.6868 2.6563 1.9589l.2995 1.9765c.192 1.2728-.6868 2.4636-1.9584 2.6563l-16.4792 2.4928c-.1179.0176-.2351.026-.3503.026ZM19.6321 2.0124c-.0163 0-.0332.0013-.0501.0039L3.1035 4.5084h0c-.1823.0273-.3073.1979-.28.3803l.2995 1.9765c.0176.1192.0899.1881.1315.2188.0416.03.1256.0788.2473.0612l16.4792-2.4928c.1823-.0273.3073-.1972.28-.3796l-.2995-1.9765c-.0248-.1653-.1673-.2839-.3295-.2839Z";
const NAPD = "M3.4512 9.1491C2.3171 9.1491 1.3197 8.3189 1.1452 7.1647L.8457 5.1875C.6537 3.9147 1.5325 2.7233 2.8041 2.5305L19.2832.0384C20.5651-.1484 21.7473.7252 21.9395 1.9973L22.2389 3.9739C22.4309 5.2467 21.5521 6.4375 20.2805 6.6301L3.8013 9.1229C3.6835 9.1405 3.5664 9.1491 3.4512 9.1491Z";
const TENF = "M15.7071 14.7071L12.7071 17.7071C12.5117 17.9024 12.2559 18 12 18S11.4883 17.9024 11.2929 17.7071L8.2929 14.7071C7.9023 14.3164 7.9023 13.6836 8.2929 13.2931 8.6836 12.9025 9.3164 12.9024 9.7069 13.2931L10.9999 14.586V11C10.9999 10.4479 11.4477 10 11.9999 10 12.552 10 12.9999 10.4479 12.9999 11V14.586L14.2928 13.2931C14.6835 12.9024 15.3163 12.9024 15.7068 13.2931 16.0973 13.6837 16.0977 14.3165 15.7071 14.7071Z";
// Thân tên vẽ từ mũi lên, dài ngắn theo d; khúc ngang ở cuối chỉ để nới khung bao, không bao giờ vẽ tới.
const DAU = "M15 13.3333L12 16.3333L9 13.3333", CAN = "M12 16.3333V7.3333H14H10", DAI = 15, NGHI = 6;
/** mui, duoi: mũi tên và đuôi tên đi xuống (dương) hay lên; nap: nắp xoay quanh bản lề, 8,6 là đậy khít, âm là mở thêm; ca: cả hộp. */
export const nuot = (dur, { mui, duoi, nap, ca }) => {
  const M = doc("tx", mui, dur), D = doc("tx", duoi, dur), op = yenDong(dur), n = Math.round(dur * 0.06);
  const d = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${+t.toFixed(2)}L ${((1 - (NGHI + M(t) - D(t)) / DAI) / 1.01).toFixed(4)}`).join(", ");
  // Bản Fill: khe giữa nắp và miệng hộp nhọn như lưỡi dao, quanh đỉnh khe hai mép cắt nhau để lại sợi xám ở cỡ nhỏ. Miếng nêm theo sát đỉnh khe, phủ cả hai bên.
  const R = doc("r", nap, dur), nem = khung(dur, "2.6 8", undefined, (t) => { const g = Math.max(0.4, 8.6003 - R(t)) * Math.PI / 180, x = (0.2 + 1.0925 / Math.cos(g)) / Math.tan(g); return { tx: Math.min(x, 17), sx: Math.max(0.01, Math.min((0.05 * Math.min(1, t / 100, (dur - t) / 100)) / Math.tan(g), (17.5 - x) / 8)), op: t > 0 && t < dur - 2.5 && x < 17 ? 1 : 0 }; });
  return spec(dur, { root: ca, nem, nap: { o: "2.6 8.2", r: nap }, hop: { o: "12 21.3333" }, yen: { o: "12 12", op: op.yen }, dau: { o: "12 12", ty: mui, op: op.dong }, can: { o: "12 12", ty: mui, d, op: op.dong } }, { tron: true });
};
// Mũi tên bản tô nằm thấp hơn bản nét 0,6667.
const DAUF = "M15 14L12 17L9 14", CANF = "M12 17V8H14H10";
const ten = (f) => f("yen", "M15 13.3333L12 16.3333L9 13.3333M12 16V10.3333") + f("dau", DAU, AN) + f("can", CAN, AN);
export default {
  y: "Nắp hé thêm, mũi tên rướn lên rồi cắm phập xuống đáy hộp, hộp bị nện lún xuống thì nắp sập khít lại như vừa nuốt trọn, ngậm một nhịp rồi nắp bật hé ra như cũ",
  spec: nuot(900, {
    mui: "150S -1.9, 180L -1.9, 330F 1.5, 480L 1.45, 640S -.5, 800S 0", duoi: "150S -.8, 185L -.8, 345F 1.5, 480L 1.3, 640S -.35, 800S 0",
    nap: "150S -4, 260L -4, 415F 7.7, 500L 7.7, 650O -4, 830S 0",
    ca: { o: "12 21.3333", ty: "150S 1.6, 300L 1.6, 400O 2.5, 490L 2.4, 650S 1.55, 850S 0" },
  }),
  ve: {
    outline: net("hop", HOP) + net("nap", NAP) + ten((n, d, a) => net(n, d, 2, a)),
    "outline-duo": mang("nap", NAP, 2, 'opacity=".3"') + net("hop", HOP) + net("nap", NAP) + ten((n, d, a) => net(n, d, 1, a)),
    fill: khoet(den("yen", TENF) + netDen("dau", DAUF, 2, AN) + netDen("can", CANF, 2, AN), mang("hop", TO)) + mang("nem", "M-9.4 6.9H10.6V8.9H-9.4Z", 1, AN) + mang("nap", NAPF, 2),
    "fill-duo": mang("hop", TO, 2, 'opacity=".4"') + mang("nap", NAPD) + mang("yen", TENF) + net("dau", DAUF, 1, AN) + net("can", CANF, 1, AN),
  },
};
