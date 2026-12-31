import { spec } from "./_dung.mjs";
import { giay, veBanDo } from "./map-check.mjs";
import { camGhim, veGhim, hoGhim } from "./user-pin.mjs";
// Mũi ghim; hai bản tô của hình gốc thấp hơn cỡ chuẩn 0,0176.
const X = 19.3333, Y = 23, YT = 23.0176;
export const PHAI = 10.6992, DAY = 11.7216;
const DUR = 900, T = 350, GHIM = camGhim(DUR, X, Y, T, { cao: 3.6 });
export default {
  y: "Ghim nhấc bổng lên ngả ra rồi cắm phập xuống giữ chặt góc bản đồ, tờ giấy bị giật nảy tung lên, sóng chạy từ chỗ ghim sang mép trái, rồi rơi xuống nằm phẳng, ghim rung quanh mũi rồi đứng yên",
  spec: spec(DUR, {
    // Góc phải bị ghim giữ nên chỉ nhích, mép trái tung cao nhất.
    ...giay(DUR, { cham: T, keo: [0, -1.9], sup: 1, tre: 24, phai: PHAI, day: DAY, nhip: [[45, "O", -0.35], [145, "O", 1], [160, "L", 1], [285, "F", -0.14], [400, "O", 0]], rut: { phai: `0L 0, 130O 2.7, 240L 2.7, ${T}F 0` } }),
    // Ghim chạm mép phải và đáy: lúc động giữ lùi vào 0,16.
    ghim: { ...GHIM, tx: GHIM.tx.replace(/^0L [^,]+/, "0L 0, 2L -.16").replace(new RegExp(`${DUR}L ([^,]+)$`), `${DUR - 1.4}L $1, ${DUR - 0.7}L 0`), ty: `2L -.16, 190O -3.6, 232L -3.6, ${T}F -.16, ${DUR - 1.4}L -.16, ${DUR - 0.7}L 0` },
  }, { tron: true }),
  ve: veBanDo({
    phai: PHAI, day: DAY, nep: 12.43, choTrai: true, ho: hoGhim(X, Y, "ghim", 0.6), hoT: hoGhim(X, YT, "ghim", 0.2),
    khuyet: "M8.6987 17.8C9.0262 17.9008 12.7315 18.9499 12.7113 18.7757C12.6822 18.5243 12.6667 18.2656 12.6667 18C12.6667 14.3179 15.6512 11.3333 19.3333 11.3333C20.0331 11.3333 20.7075 11.4411 21.3412 11.6409H30V30H8.6987Z",
    khuyetT: "M13.1373 20.4773C12.8467 19.7253 12.6667 18.9 12.6667 17.9987C12.6667 14.3227 15.6573 11.3333 19.3333 11.3333C20.5533 11.3333 21.6827 11.6866 22.6667 12.2613H30V30H13.1373Z",
    khuyetD: "M13.1357 20.4779C12.8483 19.7341 12.6667 18.9061 12.6667 18C12.6667 15.6376 13.9003 13.5592 15.7573 12.3749C16.7912 11.7156 18.0183 11.3333 19.3333 11.3333C20.5469 11.3333 21.6856 11.6589 22.6667 12.2273H30V30H13.1357Z",
  }, (c, s) => veGhim(X, /fill/.test(s) ? YT : Y, c, s)),
};
