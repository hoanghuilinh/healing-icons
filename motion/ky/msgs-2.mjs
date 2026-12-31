import { spec, net, mang, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { DU, mauDuong, netNe, theo, yenDong } from "./chats.mjs";
const YEN = "M15.4131 6.3395C14.2967 4.4163 12.2698 3.0879 9.9063 3.0042C6.083 2.8691 3 6.1605 3 9.9863V15.6667C3 16.0348 3.2985 16.3333 3.6667 16.3333H6.3671";
// Giọt sau vẽ trọn: hai nét cùng đi từ góc nhọn, một nét lên lưng qua đỉnh, một nét đi dọc đáy; đầu mỗi nét luôn né giọt trước.
const TREN = "M3.6667 16.3333C3.2985 16.3333 3 16.0348 3 15.6667V9.9863C3 6.1605 6.083 2.8691 9.9063 3.0042C12.2698 3.0879 14.2967 4.4163 15.4131 6.3395C15.95 7.268 16.291 8.34 16.329 9.427C16.4642 13.2503 13.1728 16.3333 9.347 16.3333H7";
const DUOI = "M3 15.6667C3 16.0348 3.2985 16.3333 3.6667 16.3333H9.347C13.1728 16.3333 16.4642 13.2503 16.329 9.427C16.291 8.34 15.95 7.268 15.4131 6.3395C14.2967 4.4163 12.2698 3.0879 9.9063 3.0042";
const TRUOC = "M21 15.9568V20.3333C21 20.7014 20.7067 21 20.3385 21H16.315C12.8583 21 10.1885 18.4919 10.3398 15.4016C10.4737 12.6671 12.667 10.4737 15.4015 10.3399C18.4919 10.1886 21 12.8628 21 15.9568Z";
const TRUOCF = "m19.9069 11.0664c-1.2545-1.194-2.8704-1.8196-4.554-1.7252-3.2669.1601-5.8516 2.7448-6.0117 6.0117-.0813 1.6588.5183 3.2487 1.6875 4.4765 1.3139 1.3796 3.2403 2.1705 5.2864 2.1705h4.0235c.916 0 1.6615-.7473 1.6615-1.6667v-4.3763c0-1.8412-.7631-3.6237-2.0931-4.8907Z";
const SAUD = "m9.9415 2.0045c-2.026-.0827-3.9641.6849-5.4603 2.1296-1.5768 1.5228-2.4811 3.6556-2.4811 5.8523v5.6804c0 .9193.7473 1.6667 1.6667 1.6667h5.6804c2.1967 0 4.3295-.9043 5.8523-2.4811 1.4447-1.4968 2.2012-3.4361 2.1296-5.4603-.1419-4.0007-3.3867-7.2455-7.3873-7.3873Z";
/** Hai giọt lăn quanh tâm phần tròn của mình: sau, truoc là chuyển động từng giọt; viền giọt sau né giọt trước (góc nhọn giọt sau đừng quay vào phía giọt trước). */
export const haiGiotLan = (dur, sau, truoc, khe = 1.1, v = 2.4) => {
  const s = { o: "9.68 9.65", ...sau }, g = { o: "15.67 15.67", ...truoc }, S = theo(dur, s), T = theo(dur, g), F = mauDuong(TRUOC, 0.6), op = yenDong(dur);
  const nua = (d, dau) => { const { kenh } = netNe(dur, { d, dau, M: S, vat: (t) => F.map(T(t)), khe, v }); return { ...khung(dur, s.o, "sau", (t) => ({ d: kenh(t) })), op: op.dong }; };
  return { sau: s, truoc: g, yen: { o: s.o, up: "sau", op: op.yen }, tren: nua(TREN, [15.4131, 6.3395]), duoi: nua(DUOI, [6.3671, 16.3333]) };
};
const DUR = 900, veSau = (c) => net("yen", YEN, c) + net("tren", chia(TREN) + DU, c, AN) + net("duoi", chia(DUOI) + DU, c, AN);
export default {
  y: "Hai giọt áp vào nhau lăn ngược chiều nhau như hai bánh răng ăn khớp, hai góc nhọn cùng hất từ dưới lên trên, khựng một nhịp rồi lăn trả về, lắc nhẹ và yên",
  spec: spec(DUR, haiGiotLan(DUR,
    { r: "120O -9, 330S 94, 395L 90, 600S -7, 740G 2, 860G 0", tx: "120O 0, 225S 1, 330S .5, 395L .5, 500S 1, 600S 0", ty: "120O 0, 330S .4, 395L .4, 600S 0" },
    { r: "120O 9, 330S -94, 395L -90, 600S 7, 740G -2, 860G 0", tx: "120O 0, 225S -.45, 330S -.4, 395L -.4, 500S -.45, 600S 0", ty: "120O 0, 330S -.4, 395L -.4, 600S 0" },
  ), { tron: true }),
  ve: {
    outline: veSau(2) + net("truoc", TRUOC),
    "outline-duo": mang("truoc", TRUOC, 2, 'opacity=".3"') + veSau(1) + net("truoc", TRUOC),
    fill: veSau(2) + mang("truoc", TRUOCF),
    "fill-duo": mang("sau", SAUD, 2, 'opacity=".4"') + mang("truoc", TRUOCF),
  },
};
