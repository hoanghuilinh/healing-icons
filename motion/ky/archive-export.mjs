import { spec, net, mang, mo, khoet, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { veKhay } from "./archive-content.mjs";
const s4 = (n) => +n.toFixed(4);
/** Khay có vách khuyết, bốn style, lấy thân từ veKhay. vach: các nét vách [bộ phận, đường], chân kéo dài xuống V27 (dưới mép khay tự ẩn); vachD: các mảng nhạt Fill Duo; ho: khoảng hở đi theo dấu, chỉ khoét mảng nhạt; dau(màu, style).
 * Vách tên "khay" thì liền khối với khay, tên khác thì đặt up: "khay". */
export const khayVach = ({ vach, vachD, ho = "" }, dau) => {
  const v = veKhay(), G = /<path [^>]*data-part="giay"[^>]*\/>/, n = vach.map(([p, d]) => net(p, d)).join(""), m = mo(0.4, ...vachD.map(([p, d]) => mang(p, d, 2)));
  return Object.fromEntries(Object.keys(v).map((s) => [s, v[s].replace(G, s === "fill-duo" ? (ho ? khoet(ho, m, "h") : m) : n) + dau(s === "outline" || s === "fill" ? 2 : 1, s)]));
};
/** Mũi tên có đầu và đuôi đi riêng: thân đổi chiều dài thật nên nét luôn dày 2. huong: vectơ đơn vị; dai: thân lúc nghỉ; them: thân dài thêm nhiều nhất; dau, duoi: quãng đi theo hướng (âm là lùi).
 * Bộ phận: "dau", "than" (chỉ hiện lúc nghỉ), "noi" (thân lúc động, vẽ bằng thanNoi). */
export const tenPhong = (dur, [x, z], dai, them, dau, duoi) => {
  const D = track("t", dau, dur), U = track("t", duoi, dur), o = "12 12", di = (t) => ({ tx: x * tai(D, t), ty: z * tai(D, t) });
  return {
    dau: khung(dur, o, undefined, di), than: { o, op: "0L 0" },
    noi: { ...khung(dur, o, undefined, (t) => ({ ...di(t), d: (1 - (dai + tai(D, t) - tai(U, t)) / (dai + them)) / 1.01 })), op: "0L 1" },
  };
};
/** Nét thân lúc nghỉ và lúc động. goc: [x, y] chỗ thân gặp đầu tên; thieu: phần thân ngắn hơn `dai` (gấp lại trong bề dày nét). */
export const thanNoi = ([a, b], [x, z], dai, them, c, thieu = 0) => {
  const p = (k) => `${s4(a - x * k)} ${s4(b - z * k)}`;
  return net("than", `M${p(0)}L${p(dai - thieu)}`, c) + net("noi", `M${p(0)}${thieu ? `L${p(thieu / 2)}L${p(0)}` : ""}L${p(dai - thieu + them)}`, c, AN);
};
const DAI = 7.3333, THEM = 4, LEN = [0, -1];
export default {
  y: "Mũi tên nén xuống miệng khay ép khay lún, rồi phóng thẳng lên hất hai vách khay bật mở, khay bị kéo nhảy theo, miệng bật cong lên; khay rơi về lún một cái, hai vách khép lại",
  spec: spec(900, {
    ...tenPhong(900, LEN, DAI, THEM, "165O -3, 205L -3, 335F 2.2, 430O 2.45, 450L 2.45, 660G -.35, 800G 0", "165O -1, 235L -1, 400G 1.9, 450L 1.9, 675G -.3, 805G 0"),
    khay: { o: "12 21.3333", ty: "165O 1.3, 285L 1.3, 425O -1.5, 445L -1.5, 575F 0", sy: "165O .9, 285L .9, 380O 1.03, 480G 1, 575L 1, 635O .9, 745G 1.015, 840G 1", sx: "165O 1.02, 285L 1.02, 380O 1, 575L 1, 635O 1.02, 745G 1" },
    mieng: { o: "12 15", up: "khay", ty: "165O .9, 285L .9, 385O -1.2, 460L -1.2, 585F .3, 645O .9, 765G -.2, 860G 0" },
    trai: { o: "3.6667 13.6667", up: "khay", r: "225L 0, 325O -9, 450L -9, 585F 0, 660O -1.5, 780G 0" },
    phai: { o: "20.3333 13.6667", up: "khay", r: "225L 0, 325O 9, 450L 9, 585F 0, 660O 1.5, 780G 0" },
    traid: { o: "2.6667 14.6667", up: "khay", k: "225L 0, 325O 9, 450L 9, 585F 0, 660O 1.5, 780G 0" },
    phaid: { o: "21.3333 14.6667", up: "khay", k: "225L 0, 325O -9, 450L -9, 585F 0, 660O -1.5, 780G 0" },
  }, { tron: true }),
  ve: khayVach({
    vach: [["trai", "M6.3333 3.6667C4.86 3.6667 3.6667 4.86 3.6667 6.3333V27"], ["phai", "M17.6667 3.6667C19.14 3.6667 20.3333 4.86 20.3333 6.3333V27"]],
    vachD: [["traid", "M16.6667 2.6667H6.3333A3.6667 3.6667 0 0 0 2.6667 6.3333V30H16.6667Z"], ["phaid", "M7.3333 2.6667H17.6667A3.6667 3.6667 0 0 1 21.3333 6.3333V30H7.3333Z"]],
  }, (c, s) => { const h = s === "fill-duo" ? 2 : 0; return thanNoi([12, 3.6667 + h], LEN, DAI, THEM, c, h / 3) + net("dau", `M8.6667 ${7 + h}L12 ${3.6667 + h}L15.3333 ${7 + h}`, c); }),
};
