import { spec, net, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { tru, batTang } from "./database-check.mjs";
import { DAY, KHOI2, ne, doc } from "./database-minus.mjs";
import { congXoay } from "./map-plus.mjs";
import { theo } from "./pin-pen.mjs";
const CONG = "M19.6667 16.3333V23M23 19.6667H16.3333", GIUA = "M3.6667 12C3.6667 13.6573 7.3973 15 12 15C13.47 15 14.8516 14.8627 16.0503 14.6221", VACH = "M20.3333 5.6667V12.3891";
/** Ba tầng của trụ kèm các nét né dấu: vành dưới, vành giữa và thành phải rút đầu lại vừa đủ khi dấu lấn tới. ty: { day, giua, dia }; net: hình ba nét { day, giua, vach }; hinh(t): các mảnh của dấu (xem ne). */
export const truNe = (dur, ty, hinhNet, hinh, khe) => {
  const f = (d, k) => ({ d: ne(dur, { d, di: doc(ty[k], dur), hinh, khe }) });
  return { ...batTang(dur, ty.day, ty.giua, ty.dia, { day: f(hinhNet.day, "day"), giua: f(hinhNet.giua, "giua") }), vach: { o: "20.3333 5.6667", ty: ty.dia, ...f(hinhNet.vach, "dia") } };
};
/** Dấu cộng xoay bật, trụ cao thêm một khúc ở tầng dưới. no: dãy mốc phồng của lỗ tròn quanh dấu trong khối mờ Fill Duo (lúc nghỉ nằm gọn trong chỗ khuyết sẵn). */
export const themTang = (dur, ty, k, no) => {
  const { dau, lo: { deu, r, ...quang } } = congXoay(k, no), cong = { dau, quang }, M = theo(dur, dau), hinh = (t) => { const m = M(t); return [[[19.6667, 16.3333], [19.6667, 23]], [[16.3333, 19.6667], [23, 19.6667]]].map((d) => ({ d: d.map(m), r: m.s })); };
  return { ...truNe(dur, ty, { day: DAY, giua: GIUA, vach: VACH }, hinh), ...cong };
};
const DUR = 880;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ lấy đà rồi bật to xoay một phần tư vòng, trụ được kích cao thêm một khúc: đáy tì xuống, tầng dưới dài ra đẩy mặt đĩa bật lên, rồi cả trụ sập khít về chỗ",
  spec: spec(DUR, themTang(DUR, {
    dia: "245L 0, 355O -1.5, 465L -1.5, 575F .7, 625O 1.1, 780G 0", giua: "245L 0, 355O -2, 465L -2, 575F .3, 625O .5, 780G 0", day: "245L 0, 335O .7, 465L .7, 575F 0",
  }, {
    // Dấu sát mép 24: lúc động giữ lùi vào 0,16.
    r: "140O -32, 190L -32, 400S 99, 560G 87, 720G 90", s: "140O .8, 190L .8, 375O 1.16, 445L 1.16, 590G .96, 730G 1", tx: "2L -.16, 140G -.16, 370O -1.1, 445L -1.1, 600G -.16, 878L -.16, 879L 0", ty: "2L -.16, 140G -.16, 370O -1.1, 445L -1.1, 600G -.16, 878L -.16, 879L 0",
  }, "85L 1, 250S 2.12, 560L 2.12, 730G 1"), { tron: true }),
  ve: tru({ giua: chia(GIUA), day: chia(DAY), khoi2: KHOI2, ho: netDen("day", "M23 19.6667H16.3333", 6) + den("quang", "M19.6667 16.6667a3 3 0 1 0 0 6a3 3 0 1 0 0-6") }, (c, s) => (s === "fill-duo" ? "" : net("vach", VACH)) + net("dau", CONG, c)),
};
