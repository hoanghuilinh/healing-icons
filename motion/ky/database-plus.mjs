import { spec, net, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { tru, batTang } from "./database-check.mjs";
import { DAY, ne, doc } from "./database-minus.mjs";
import { congXoay } from "./map-plus.mjs";
import { theo } from "./pin-pen.mjs";
const CONG = "M19.6667 16.3333V23M23 19.6667H16.3333", GIUA = "M3.6667 12C3.6667 13.6573 7.3973 15 12 15C13.47 15 14.8516 14.8627 16.0503 14.6221", VACH = "M20.3333 5.6667V12.3891";
const TRAI = "C9.2697 17 6.7048 16.584 4.7465 15.8412C4.1722 15.6233 3.6112 15.3628 3.0978 15.0511C2.9128 14.9387 2.6667 15.0677 2.6667 15.2841V18.3333C2.6667 19.1528 3.1308 19.8009 3.6733 20.2628C4.2198 20.728 4.9516 21.1016 5.7686 21.3957C7.4112 21.9871 9.6144 22.3333 12 22.3333", PHAI = "C14.3856 22.3333 16.5888 21.9871 18.2314 21.3957C19.0484 21.1016 19.7802 20.728 20.3267 20.2628C20.8692 19.8009 21.3333 19.1528 21.3333 18.3333V";
/** Khối mờ dưới của Fill Duo vẽ đủ cả trụ: chỗ khuyết quanh dấu do lỗ của chính dấu cắt ra. */
export const KHOI2D = `M12 17${TRAI}${PHAI}15.2841C21.3333 15.0677 21.0872 14.9387 20.9022 15.0511C20.3888 15.3628 19.8278 15.6233 19.2535 15.8412C17.2952 16.584 14.7303 17 12 17Z`;
// Riêng dấu cộng: phần sau lỗ có mép trên hạ ngang 16,7304 để nằm trọn trong chỗ khuyết lúc nghỉ.
const KHOI2C = `M15.7151 16.7304C14.5448 16.9071 13.2909 17 12 17${TRAI}${PHAI}16.7304Z`;
/** Ba tầng của trụ kèm các nét né dấu: vành dưới, vành giữa và thành phải rút đầu lại vừa đủ khi dấu lấn tới. ty: { day, giua, dia }; net: hình ba nét { day, giua, vach }; hinh(t): các mảnh của dấu (xem ne). */
export const truNe = (dur, ty, hinhNet, hinh, khe) => {
  const f = (d, k) => ({ d: ne(dur, { d, di: doc(ty[k], dur), hinh, khe }) });
  return { ...batTang(dur, ty.day, ty.giua, ty.dia, { day: f(hinhNet.day, "day"), giua: f(hinhNet.giua, "giua") }), vach: { o: "20.3333 5.6667", ty: ty.dia, ...f(hinhNet.vach, "dia") } };
};
/** Dấu cộng xoay bật, trụ cao thêm một khúc ở tầng dưới. no: dãy mốc phồng của lỗ tròn quanh dấu trong khối mờ Fill Duo (lúc nghỉ nằm gọn trong chỗ khuyết sẵn); giu: dãy mốc cỡ của lỗ giữ chỗ đi theo trụ, thu lại khi lỗ tròn đã trùm lên nó, trả lại trước khi lỗ tròn xẹp. */
export const themTang = (dur, ty, k, no, giu) => {
  const { dau, lo: { deu, r, ...quang } } = congXoay(k, no), cong = { dau, quang }, M = theo(dur, dau), hinh = (t) => { const m = M(t); return [[[19.6667, 16.3333], [19.6667, 23]], [[16.3333, 19.6667], [23, 19.6667]]].map((d) => ({ d: d.map(m), r: m.s })); };
  return { ...truNe(dur, ty, { day: DAY, giua: GIUA, vach: VACH }, hinh), ...cong, giu: { o: "19.6667 19.6667", up: "day", s: giu } };
};
const DUR = 880;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ lấy đà rồi bật to xoay một phần tư vòng, trụ được kích cao thêm một khúc: đáy tì xuống, tầng dưới dài ra đẩy mặt đĩa bật lên, rồi cả trụ sập khít về chỗ",
  spec: spec(DUR, themTang(DUR, {
    dia: "245L 0, 355O -1.5, 465L -1.5, 575F .7, 625O 1.1, 780G 0", giua: "245L 0, 355O -2, 465L -2, 575F .3, 625O .5, 780G 0", day: "245L 0, 335O .7, 465L .7, 575F 0",
  }, {
    // Dấu sát mép 24: lúc động giữ lùi vào 0,16.
    r: "140O -32, 190L -32, 400S 99, 560G 87, 720G 90", s: "140O .8, 190L .8, 375O 1.16, 445L 1.16, 590G .96, 730G 1", tx: "2L -.16, 140G -.16, 370O -1.1, 445L -1.1, 600G -.16, 878L -.16, 879L 0", ty: "2L -.16, 140G -.16, 370O -1.1, 445L -1.1, 600G -.16, 878L -.16, 879L 0",
  }, "85L 1, 250S 2.12, 640L 2.12, 760G 1", "250L 1, 330S .02, 545L .02, 635S 1"), { tron: true }),
  ve: tru({ giua: chia(GIUA), day: chia(DAY), khoi2: KHOI2C, ho: netDen("giu", "M23 19.6667H16.3333", 6) + den("quang", "M19.6667 16.6667a3 3 0 1 0 0 6a3 3 0 1 0 0-6") }, (c, s) => (s === "fill-duo" ? "" : net("vach", VACH)) + net("dau", CONG, c)),
};
