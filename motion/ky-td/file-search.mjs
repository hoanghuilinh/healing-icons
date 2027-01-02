import { spec, doc } from "./_td.mjs";
import { net } from "../ky/_dung.mjs";
import goc from "../ky/file-search.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuGiay, phat, hinhGiay, bot, ne } from "./_giay.mjs";
const DUR = 1080, HAI = thieuGiay(11.8893, 12.3693), C = [18.6667, 18.6667];
// Kính chui vào trang qua góc hở, lướt dưới dòng chữ rồi ra hẳn bên trái; quai xoay nằm ngang theo sau cho lọt khe cạnh trái.
const kinh = {
  o: C.join(" "), tx: "120O 1.3, 150L 1.3, 395S -17.3, 465L -17.7, 715S .6, 880G 0", ty: "120O 1, 150L 1, 270G -2.7, 630L -2.7, 730S .4, 890G 0",
  r: "120O 7, 150L 7, 275G -40, 322L -40, 418S 14, 476L 14, 562S -40, 600L -40, 745S 5, 900G 0", s: "150L 1, 270G .92, 345L .92, 430S 1, 475L 1, 545S .92, 600L .92, 740S 1",
};
const than = { o: "12 12", tx: "120O -.8, 150L -.8, 395S 4.7, 465L 4.9, 715S -.7, 880G 0" };
const quang = { o: C.join(" "), up: "kinh", s: "150L 1, 260G .87, 600L .87, 740S 1" };
const M = dua(DUR, kinh);
// Khoảng cách tới hai đoạn viền mọc thêm: lúc rời chỗ và lúc về rộng như hình nghỉ (ho + k0), giữa chừng hẹp hơn (ho + k1); quai tính riêng cho cạnh phải.
const vien = (ho, k0, k1, quai) => moc(DUR, HAI, than, null, (t) => { const [x, y] = M(t, C), k = t < 240 || t > 700 ? k0 : k1; return [[[x - k, y], [x + k, y]], [[x, y - k], [x, y + k]], ...(quai ? [[M(t, [20.79, 20.79]), M(t, [23, 23])]] : [])]; }, { ho, v: 2.6 });
const dau = (t) => [[M(t, C), M(t, C)], [M(t, [20.79, 20.79]), M(t, [23, 23])]];
// Cạnh trái chẻ đôi ở ngang tầm kính, mở ra trước kính và khép lại sau lưng kính.
const TREN = "M20.3333 11.8893V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V15.6", DUOI = "M12.3693 21.6667H6.3333C4.86 21.6667 3.6667 20.472 3.6667 19V15.6";
// Dòng chữ dưới nhường chỗ cho kính: bị kính nuốt từ phải sang, rồi hiện lại từ phải sau lưng kính.
const KX = doc("tx", kinh.tx, DUR), KY = doc("ty", kinh.ty, DUR), TX = doc("tx", than.tx, DUR), HO = 6.5;
const n = Math.round(DUR / 16.5), T = Array.from({ length: n + 1 }, (_, i) => (DUR * i) / n);
const chu = T.map((t) => { const x = C[0] + KX(t) - TX(t), h = HO * HO - (C[1] + KY(t) - 13) ** 2; if (h <= 0) return [t, 0, 1]; const q = Math.sqrt(h), trai = (13.6667 - (x - q)) / 6, phai = (x + q - 7.6667) / 6; return trai <= 0.9 ? [t, Math.max(0, trai), 1] : phai <= 0.9 ? [t, -Math.max(0, phai), 1] : [t, x > 10.6667 ? 0.95 : -0.95, 0]; });
const op = chu.flatMap(([t, , o], i) => (i && o !== chu[i - 1][2] ? (o ? [`${(t - 1).toFixed(2)}L 0`, `${t.toFixed(2)}L 1`] : [`${(chu[i - 1][0] + 1).toFixed(2)}L 1`, `${(chu[i - 1][0] + 2).toFixed(2)}L 0`]) : [])).join(", ");
export default {
  y: "Kính lúp lướt một mạch dọc dòng chữ ra hẳn ngoài mép trái trang giấy, trang giấy trượt ngược sang phải, mép giấy mở lối cho kính rồi khép lại sau lưng, rồi cả hai lướt về chỗ",
  spec: spec(DUR, {
    kinh, quang, than, ...phat(DUR, "180L 1, 340O .6, 480S 1.05, 620S .7, 800G 1.05, 920G 1"),
    d2: { o: "12 12", tx: than.tx, d: bot(chu.map(([t, d]) => `${t.toFixed(2)}L ${d.toFixed(3)}`).join(", "), 0.004), op: `0L 1, ${op}` },
    tren: { ...than, d: ne(DUR, [[3.6667, 15.6], [3.6667, 5], [3.87, 3.98], [4.45, 3.11], [5.31, 2.54], [6.3333, 2.3333], [13.7813, 2.3333], [14.29, 2.44], [14.724, 2.724], [19.9427, 7.9427], [20.23, 8.37], [20.3333, 8.8853], [20.3333, 11.8893]], than, dau, [5.5, 3.5], 3.8, 14) },
    duoi: { ...than, d: ne(DUR, [[3.6667, 15.6], [3.6667, 19], [4.45, 20.9], [6.3333, 21.6667], [12.3693, 21.6667]], than, dau, [5.5, 3.5], 3.8) },
    noi0: vien(4.2, 2.7, 1.4, true).noi0, noi1: vien(5.6, 1.1, 0, false).noi1,
  }, { tron: true }),
  ve: hinhGiay(goc.ve, HAI, (s, st) => {
    const h = s.replace(/<path data-part="(than|cho)" fill="#000" d="M18\.6667 13\.3333[^>]*>/g, "");
    return /^outline/.test(st) ? h.replace(/<path [^>]*data-part="than"[^>]*? d="M20\.3333 11\.8893V[^>]*>/, "") + net("tren", TREN) + net("duoi", DUOI) : h;
  }),
};
