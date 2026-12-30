import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// ===== Xe tải dùng chung cho họ truck-* (dấu ở góc trên trái) =====
// "than" là thùng xe và gầm, "cabin" là buồng lái (up than, trễ hơn thùng), "banh" là cả hai bánh, bám đất. Ít bộ phận động thì trình duyệt vẽ nhẹ: hai bánh chung một path, buồng lái chung một path.
// Gầm xe vẽ liền qua sau hai bánh rồi che bằng hai đĩa bán kính 1,75 đi theo bánh: đĩa nằm trong nét vành bánh nên lúc nghỉ trùng hình gốc, thân lún hay nẩy thì lòng bánh vẫn trống, không hở.
const n = (v) => +v.toFixed(3);
const TRONG = (x, y, r) => `M${x} ${n(y - r)}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}Z`;
/** Bốn style. v: xe thấp hơn bao nhiêu (0 cho alert, heart, pin, refresh; .5 cho check, clock, pen, search); vD: như v ở Fill Duo.
 * noc: x đầu nét nóc thùng; vai: y đầu nét cạnh trái (hai bản Outline);
 * nen: [x mép trái, mép khuyết từ cạnh trái lên tới nóc, y nóc] của nền Outline Duo gốc; to, toD: mép khuyết của Fill, Fill Duo từ cạnh trái "M0 ..." lên tới nóc, phần còn lại của xe tự nối;
 * ho, hoD: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết 0,2; dau(màu, style). */
export const xeTai = ({ v = 0, vD = v, noc, vai, nen, to, toD = to, ho, hoD = ho }, dau) => {
  const Y = (y) => n(y + v), D = (y) => n(y + vD);
  const lo = (y) => den("banh", TRONG(4.5, y, 1.75) + TRONG(12.25, y, 1.75));
  const banh = (y) => mang("banh", [4.5, 12.25].map((x) => TRONG(x, y, 2.5) + TRONG(x, y, 1)).join(""), 1, 'fill-rule="evenodd"');
  const day = (y) => `M11 ${y(5)}H14.454C15.052 ${y(5)} 15.603 ${y(5.301)} 15.926 ${y(5.804)}L17.721 ${y(8.597)}C17.904 ${y(8.88)} 18 ${y(9.208)} 18 ${y(9.544)}V${y(11.75)}C18 ${y(13.268)} 16.768 ${y(14.5)} 15.25 ${y(14.5)}H11Z`;
  const than = (nen = "") => khoet(lo(Y(14)), nen + net("than", `M${noc} ${Y(2.75)}H10.25C11.355 ${Y(2.75)} 12.25 ${Y(3.645)} 12.25 ${Y(4.75)}V${Y(13.75)}H2.75C1.645 ${Y(13.75)} .75 ${Y(12.855)} .75 ${Y(11.75)}V${vai}`)
    + net("cabin", `M12.25 ${Y(5.75)}H14.454C14.794 ${Y(5.75)} 15.111 ${Y(5.923)} 15.295 ${Y(6.209)}L17.091 ${Y(9.003)}C17.195 ${Y(9.164)} 17.25 ${Y(9.352)} 17.25 ${Y(9.544)}V${Y(11.75)}C17.25 ${Y(12.855)} 16.355 ${Y(13.75)} 15.25 ${Y(13.75)}H12.25M12.25 ${Y(9.25)}H17.153`), "x") + net("banh", TRONG(4.5, Y(14), 1.75) + TRONG(12.25, Y(14), 1.75));
  const [x0, mep, yn] = nen;
  return {
    outline: than() + dau(2, "outline"),
    "outline-duo": than(mo(0.3, mang("than", `${mep}H10.25C11.355 ${yn} 12.25 ${n(yn + 0.895)} 12.25 ${n(yn + 2)}V${Y(13.75)}H2.75C1.645 ${Y(13.75)} ${x0} ${Y(12.855)} ${x0} ${Y(11.75)}Z`, 2), mang("cabin", `M11.8 ${Y(9.25)}H17.25V${Y(11.75)}C17.25 ${Y(12.855)} 16.355 ${Y(13.75)} 15.25 ${Y(13.75)}H11.8Z`, 2))) + dau(1, "outline-duo"),
    fill: khoet(lo(Y(14)) + ho, mang("than", `${to}H10.25C11.767 ${Y(2)} 13 ${Y(3.233)} 13 ${Y(4.75)}V${Y(14.5)}H2.75C1.233 ${Y(14.5)} 0 ${Y(13.267)} 0 ${Y(11.75)}Z`)
      + mang("cabin", `${day(Y)}M13 ${Y(6.5)}V${Y(8.5)}H15.876L14.664 ${Y(6.615)}C14.618 ${Y(6.543)} 14.539 ${Y(6.5)} 14.454 ${Y(6.5)}Z`, 1, 'fill-rule="evenodd"'), "x") + banh(Y(14)) + dau(2, "fill"),
    "fill-duo": khoet(lo(D(14)) + hoD, mo(0.4, mang("than", `${toD}H10.25C11.646 ${D(2)} 13.082 ${D(3.087)} 13.004 ${D(5)}V${D(14.5)}H3.4L2.973 ${D(14.484)}C1.557 ${D(14.647)} 0 ${D(13.5)} 0 ${D(11.75)}Z`, 2), mang("cabin", day(D), 2)), "x")
      + mang("cabin", `M18 ${D(10)}H13.751C13.337 ${D(10)} 13.001 ${D(9.808)} 13.001 ${D(9.25)}V${D(5)}H14.454C15.049 ${D(5)} 15.604 ${D(5.303)} 15.926 ${D(5.803)}L17.721 ${D(8.596)}C17.904 ${D(8.879)} 18 ${D(9.209)} 18 ${D(9.544)}Z`) + banh(D(14)) + dau(1, "fill-duo"),
  };
};
/** Xe bị dấu ấn xuống lúc T (45 đến 60 ms sau khi dấu bung): thùng sau lún sâu trên giảm xóc, đầu xe lún ít hơn, buồng lái trễ 40 ms, rồi nẩy lên quá một chút và yên. Bánh bè nhẹ, không rời đất.
 * lun: độ lún (đơn vị); chui: đuôi xe chúc xuống bao nhiêu độ; nay: nẩy quá; v như xeTai; het: thời lượng của icon (xe rộng kín khung nên lúc chạy bóp ngang 1,3 % cho mép khỏi nhoè ra ngoài).
 * ruon: độ rướn tới (0 đến 1, cho pin, clock): sau khi lún, hai bánh lăn tới và nóc xe đổ về trước rồi lùi về. Thân xe rộng kín khung nên chỉ nghiêng xiên quanh ngang hông, không dịch. */
export const nhunXe = (T, { v = 0, lun = 1.15, chui = 1.8, nay = 0.45, dai = 150, giu = 15, ve = 165, ruon = 0, het = 900 } = {}) => {
  const a = T + dai, b = a + giu, c = b + ve, d = c + 140;
  const banh = { o: `9 ${16.5 + v}`, sy: `${T}L 1, ${a}S .94, ${b}L .94, ${c}G 1.02, ${d}G 1`, ...(ruon ? { tx: `${T}L 0, ${a}S ${n(-0.35 * ruon)}, ${c}G ${n(1.1 * ruon)}, ${c + 40}L ${n(1.1 * ruon)}, ${d + 60}G 0` } : {}) };
  return {
    than: { o: `9 ${10.6 + v}`, ty: `${T}L 0, ${a}S ${lun}, ${b}L ${lun}, ${c}G ${-nay}, ${d}G 0`, r: `${T}L 0, ${a}S ${-chui}, ${b}L ${-chui}, ${c}G ${n(chui * 0.25)}, ${d}G 0`, sx: `2L .987, ${T}L .987, ${a}S .98, ${b}L .98, ${c}G ${n(0.987 - 0.02 * ruon)}, ${d + 60}G .987, ${het - 1.4}L .987, ${het - 0.7}L 1`,
      ...(ruon ? { k: `${T}L 0, ${a}S ${ruon}, ${c}G ${-7 * ruon}, ${c + 40}L ${-7 * ruon}, ${d + 60}G 0` } : {}) },
    cabin: { o: `13 ${10 + v}`, up: "than", ty: `${T}L 0, ${T + 70}S ${n(-0.3 * lun)}, ${a + 30}G ${n(0.2 * lun)}, ${b + 40}L ${n(0.2 * lun)}, ${c + 30}G ${n(-0.15 * lun)}, ${d + 40}G 0` },
    banh,
  };
};
/** Phần khuyết cho dấu tròn bán kính 4 ở (4, 4): dùng cho check, clock. */
export const TRON = {
  v: 0.5, vD: 0.4894, noc: 10.205, vai: 9.3364,
  nen: [1.147, "M1.147 8.70117C1.97953 9.20767 2.95594 9.5 4 9.5C7.03465 9.5 9.5 7.03391 9.5 4C9.5 3.78866 9.48715 3.58018 9.46387 3.375", 3.375],
  to: "M0 7.77065C1.00333 8.83493 2.42673 9.5 4.00266 9.5C7.03731 9.5 9.50266 7.03391 9.50266 4C9.50266 3.48015 9.43028 2.97696 9.29505 2.5",
  toD: "M0 7.7724C1.00323 8.83566 2.42493 9.5 4 9.5C7.03465 9.5 9.5 7.03391 9.5 4C9.5 3.47655 9.42661 2.97001 9.28958 2.49011",
  ho: den("dau", TRONG(4, 4, 5.3)),
};
export const DIA = TRONG(4, 4, 4);

const TICH = "M2.25 4L3.5 5.25L5.75 2.75";
// Dấu chạm hai mép 0 bên trái và bên trên: rút lại thì nhích lên lấy đà, rồi ấn chéo xuống nóc xe.
export default {
  y: "Dấu co lại rút ngắn nét tích, ấn xuống vẽ vụt nét tích ra, thùng xe lún trên giảm xóc, buồng lái lún trễ, rồi cả xe nẩy lên và đứng yên, bánh bám đất",
  spec: spec(900, {
    dau: { o: "4 4", s: "150O .84, 190G .84, 390S 1, 430G 1, 610G .97, 770G 1", r: "150O -18, 190G -18, 390S 9, 430G 9, 610G -1, 770G 0", tx: "2L .12, 150O -.2, 190G -.2, 390S .15, 430G .15, 610G .1, 898.6L .1, 899.3L 0", ty: "2L .12, 150O -.35, 190G -.35, 390S .55, 430G .55, 590G .1, 898.6L .1, 899.3L 0" },
    tich: { o: "4 4", up: "dau", d: "150O .24, 190G .24, 375G 0" },
    ...nhunXe(240, { v: 0.5 }),
  }, { tron: true }),
  ve: xeTai(TRON, (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t")),
};
