import { spec, net, mang, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { DU, mauDuong, netNe, theo, yenDong } from "./chats.mjs";
// Hai cánh của ô hở, cùng đi từ giữa góc bo dưới trái (nối trên cạnh thẳng thì hai đầu tròn chồng mép thành một cục nhỏ): cánh trên qua đỉnh, cánh dưới qua đáy lên cạnh phải; mỗi cánh vẽ dư tới góc trên phải.
const TREN = "M4.4475 19.5525C3.965 19.07 3.6667 18.4033 3.6667 17.6667V6.3333C3.6667 4.86 4.86 3.6667 6.3333 3.6667H17.6667C19.14 3.6667 20.3333 4.86 20.3333 6.3333V9";
const DUOI = "M4.4475 19.5525C4.93 20.035 5.5967 20.3333 6.3333 20.3333H17.6667C19.14 20.3333 20.3333 19.14 20.3333 17.6667V6.3333C20.3333 4.86 19.14 3.6667 17.6667 3.6667H15";
/** netNe hỏi vật ở từng điểm của nét: nhớ lại kết quả theo t cho nhanh. */
export const motLan = (f) => { const nho = new Map(); return (t) => { if (!nho.has(t)) nho.set(t, f(t)); return nho.get(t); }; };
/** Ô vuông hở vì bút: hai đầu nét né vật, vật vào trong ô thì đầu nét mọc theo khép lại sau lưng. o: chuyển động của ô; vat(t): đường gấp khúc của vật lúc t; day: nửa bề dày nét của vật; tren, duoi: hai đầu nét lúc nghỉ [x, y]; hep: [trên, dưới] mọc thêm tối đa mấy đơn vị. */
export const oNe = (dur, o, vat, { tren, duoi, day = 1, khe = 0.95, hep = [2.9, 2.9], v = 2 }) => {
  const M = theo(dur, o), op = yenDong(dur);
  const canh = (d, dau, xa) => { const { kenh } = netNe(dur, { d, dau, M, vat, day, khe, xa: () => xa, v }); return { ...khung(dur, o.o, "o", (t) => ({ d: kenh(t) })), op: op.dong }; };
  return { o, yen: { o: o.o, up: "o", op: op.yen }, tren: canh(TREN, tren, hep[0]), duoi: canh(DUOI, duoi, hep[1]) };
};
/** yen: ô lúc nghỉ, vẽ đúng hình gốc. */
export const veO = (yen) => yen + net("tren", chia(TREN) + DU, 1, AN) + net("duoi", chia(DUOI) + DU, 1, AN);
/** Ô đặc của Fill Duo. */
export const O_DAC = "M6.3333 2.6667C4.3077 2.6667 2.6667 4.3077 2.6667 6.3333V17.6667C2.6667 19.6923 4.3077 21.3333 6.3333 21.3333H17.6667C19.6923 21.3333 21.3333 19.6923 21.3333 17.6667V6.3333C21.3333 4.3077 19.6923 2.6667 17.6667 2.6667Z";
const YEN = "M20.3333 10.3333V17.6667C20.3333 19.14 19.14 20.3333 17.6667 20.3333H6.3333C4.86 20.3333 3.6667 19.14 3.6667 17.6667V6.3333C3.6667 4.86 4.86 3.6667 6.3333 3.6667H13.6667", BUT = "M21.3333 2.6667L10.3333 13.6667";
const YENF = "M20.3333 9.3333C19.7813 9.3333 19.3333 9.7813 19.3333 10.3333V17.6666C19.3333 18.5853 18.5853 19.3333 17.6666 19.3333H6.3333C5.4146 19.3333 4.6666 18.5853 4.6666 17.6666V6.3333C4.6666 5.4146 5.4146 4.6666 6.3333 4.6666H13.6666C14.2186 4.6666 14.6666 4.2186 14.6666 3.6666S14.2186 2.6666 13.6666 2.6666H6.3333C4.3106 2.6666 2.6666 4.3106 2.6666 6.3333V17.6667C2.6666 19.6894 4.3106 21.3334 6.3333 21.3334H17.6667C19.6894 21.3334 21.3334 19.6894 21.3334 17.6667V10.3333C21.3334 9.7813 20.8854 9.3333 20.3334 9.3333Z";
const BUTF = "M20.6267 1.96L9.6267 12.96C9.236 13.3507 9.236 13.984 9.6267 14.3747C9.8214 14.5694 10.0774 14.668 10.3334 14.668S10.8454 14.5707 11.0401 14.3747L22.04 3.3733C22.4307 2.9826 22.4307 2.3493 22.04 1.9586S21.016 1.5679 20.6253 1.9586Z", BUTD = "M22.0404 1.9596C22.4309 2.3501 22.4309 2.9833 22.0404 3.3738L11.0404 14.3737C10.6499 14.7643 10.0167 14.7643 9.6262 14.3737C9.2357 13.9832 9.2357 13.3501 9.6262 12.9596L20.6263 1.9596C21.0168 1.569 21.6499 1.569 22.0404 1.9596Z";
/** Đâm chéo: lui lấy đà, chui vào ô mấy đơn vị theo mỗi trục, ô giật về góc giat, lúc rút ra văng quá ra. */
export const dam = (dur, { lui, vao, giat, ra, T: [a, b, c, d, e, f], ro = 0.35 }) => {
  const cheo = (m) => { const s = (k) => m.map(([t, q, v]) => `${t}${q} ${+(k * v).toFixed(3)}`).join(", "); return { tx: s(-1), ty: s(1) }; };
  const but = { o: "10.3333 13.6667", ...cheo([[a, "S", -lui], [b, "F", vao], [b + 80, "O", vao + giat * 0.75], [c, "G", vao + giat * 0.6], [d, "O", -ra], [e, "G", ra * 0.16], [f, "G", 0]]) };
  const o = { o: "12 12", ...cheo([[b, "L", 0], [b + 80, "O", giat], [c, "G", giat * 0.8], [d + 20, "O", -ro], [e, "G", ro * 0.2], [f, "G", 0]]) };
  const B = theo(dur, but), P = mauDuong(BUT, 0.5);
  return { but, ...oNe(dur, o, motLan((t) => P.map(B(t))), { tren: [13.6667, 3.6667], duoi: [20.3333, 10.3333], hep: [3.3, 3.3], v: 2.4 }) };
};
const DUR = 860;
export default {
  y: "Bút lùi ra khỏi miệng ô rồi đâm chéo một nhát lọt hẳn vào góc dưới trái như gạch chữ ký tắt, miệng ô khép theo sau lưng, cả ô giật về góc ấy, rồi bút bật ra đẩy miệng ô mở lại",
  spec: spec(DUR, dam(DUR, { lui: 0.9, vao: 3.7, giat: 1.25, ra: 0.95, T: [140, 320, 440, 590, 730, 840] }), { tron: true }),
  ve: {
    outline: veO(net("yen", YEN)) + net("but", BUT, 2),
    "outline-duo": veO(net("yen", YEN)) + net("but", BUT),
    fill: veO(mang("yen", YENF)) + mang("but", BUTF, 2),
    "fill-duo": mang("o", O_DAC, 2, 'opacity=".4"') + mang("but", BUTD),
  },
};
