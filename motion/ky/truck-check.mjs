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
  const lo = (y) => den("banh", TRONG(6, y, 2.3333) + TRONG(16.3333, y, 2.3333));
  const banh = (y) => mang("banh", [6, 16.3333].map((x) => TRONG(x, y, 3.3333) + TRONG(x, y, 1.3333)).join(""), 1, 'fill-rule="evenodd"');
  const day = (y) => `M14.6667 ${y(6.6667)}H19.272C20.0693 ${y(6.6667)} 20.804 ${y(7.068)} 21.2347 ${y(7.7387)}L23.628 ${y(11.4627)}C23.872 ${y(11.84)} 24 ${y(12.2773)} 24 ${y(12.7253)}V${y(15.6667)}C24 ${y(17.6907)} 22.3573 ${y(19.3333)} 20.3333 ${y(19.3333)}H14.6667Z`;
  const than = (nen = "") => khoet(lo(Y(18.6667)), nen + net("than", `M${noc} ${Y(3.6667)}H13.6667C15.14 ${Y(3.6667)} 16.3333 ${Y(4.86)} 16.3333 ${Y(6.3333)}V${Y(18.3333)}H3.6667C2.1933 ${Y(18.3333)} 1 ${Y(17.14)} 1 ${Y(15.6667)}V${vai}`)
    + net("cabin", `M16.3333 ${Y(7.6667)}H19.272C19.7253 ${Y(7.6667)} 20.148 ${Y(7.8973)} 20.3933 ${Y(8.2787)}L22.788 ${Y(12.004)}C22.9267 ${Y(12.2187)} 23 ${Y(12.4693)} 23 ${Y(12.7253)}V${Y(15.6667)}C23 ${Y(17.14)} 21.8067 ${Y(18.3333)} 20.3333 ${Y(18.3333)}H16.3333M16.3333 ${Y(12.3333)}H22.8707`), "x") + net("banh", TRONG(6, Y(18.6667), 2.3333) + TRONG(16.3333, Y(18.6667), 2.3333));
  const [x0, mep, yn] = nen;
  return {
    outline: than() + dau(2, "outline"),
    "outline-duo": than(mo(0.3, mang("than", `${mep}H13.6667C15.14 ${yn} 16.3333 ${n(yn + 1.1933)} 16.3333 ${n(yn + 2.6667)}V${Y(18.3333)}H3.6667C2.1933 ${Y(18.3333)} ${x0} ${Y(17.14)} ${x0} ${Y(15.6667)}Z`, 2), mang("cabin", `M15.7333 ${Y(12.3333)}H23V${Y(15.6667)}C23 ${Y(17.14)} 21.8067 ${Y(18.3333)} 20.3333 ${Y(18.3333)}H15.7333Z`, 2))) + dau(1, "outline-duo"),
    fill: khoet(lo(Y(18.6667)) + ho, mang("than", `${to}H13.6667C15.6893 ${Y(2.6667)} 17.3333 ${Y(4.3107)} 17.3333 ${Y(6.3333)}V${Y(19.3333)}H3.6667C1.644 ${Y(19.3333)} 0 ${Y(17.6893)} 0 ${Y(15.6667)}Z`)
      + mang("cabin", `${day(Y)}M17.3333 ${Y(8.6667)}V${Y(11.3333)}H21.168L19.552 ${Y(8.82)}C19.4907 ${Y(8.724)} 19.3853 ${Y(8.6667)} 19.272 ${Y(8.6667)}Z`, 1, 'fill-rule="evenodd"'), "x") + banh(Y(18.6667)) + dau(2, "fill"),
    "fill-duo": khoet(lo(D(18.6667)) + hoD, mo(0.4, mang("than", `${toD}H13.6667C15.528 ${D(2.6667)} 17.4427 ${D(4.116)} 17.3387 ${D(6.6667)}V${D(19.3333)}H4.5333L3.964 ${D(19.312)}C2.076 ${D(19.5293)} 0 ${D(18)} 0 ${D(15.6667)}Z`, 2), mang("cabin", day(D), 2)), "x")
      + mang("cabin", `M24 ${D(13.3333)}H18.3347C17.7827 ${D(13.3333)} 17.3347 ${D(13.0773)} 17.3347 ${D(12.3333)}V${D(6.6667)}H19.272C20.0653 ${D(6.6667)} 20.8053 ${D(7.0707)} 21.2347 ${D(7.7373)}L23.628 ${D(11.4613)}C23.872 ${D(11.8387)} 24 ${D(12.2787)} 24 ${D(12.7253)}Z`) + banh(D(18.6667)) + dau(1, "fill-duo"),
  };
};
/** Xe bị dấu ấn xuống lúc T (45 đến 60 ms sau khi dấu bung): thùng sau lún sâu trên giảm xóc, đầu xe lún ít hơn, buồng lái trễ 40 ms, rồi nẩy lên quá một chút và yên. Bánh bè nhẹ, không rời đất.
 * lun: độ lún (đơn vị); chui: đuôi xe chúc xuống bao nhiêu độ; nay: nẩy quá; v như xeTai; het: thời lượng của icon (xe rộng kín khung nên lúc chạy bóp ngang 1,3 % cho mép khỏi nhoè ra ngoài).
 * ruon: độ rướn tới (0 đến 1, cho pin, clock): sau khi lún, hai bánh lăn tới và nóc xe đổ về trước rồi lùi về. Thân xe rộng kín khung nên chỉ nghiêng xiên quanh ngang hông, không dịch. */
export const nhunXe = (T, { v = 0, lun = 1.9333, chui = 1.8, nay = 0.6667, dai = 150, giu = 15, ve = 165, ruon = 0, het = 900 } = {}) => {
  const a = T + dai, b = a + giu, c = b + ve, d = c + 140;
  const banh = { o: `12 ${22 + v}`, sy: `${T}L 1, ${a}S .94, ${b}L .94, ${c}G 1.02, ${d}G 1`, ...(ruon ? { tx: `${T}L 0, ${a}S ${n(-0.4667 * ruon)}, ${c}G ${n(1.4667 * ruon)}, ${c + 40}L ${n(1.4667 * ruon)}, ${d + 60}G 0` } : {}) };
  return {
    than: { o: `12 ${14.1333 + v}`, ty: `${T}L 0, ${a}S ${lun}, ${b}L ${lun}, ${c}G ${-nay}, ${d}G 0`, r: `${T}L 0, ${a}S ${-chui}, ${b}L ${-chui}, ${c}G ${n(chui * 0.25)}, ${d}G 0`, sx: `2L .987, ${T}L .987, ${a}S .98, ${b}L .98, ${c}G ${n(0.987 - 0.02 * ruon)}, ${d + 60}G .987, ${het - 1.4}L .987, ${het - 0.7}L 1`,
      ...(ruon ? { k: `${T}L 0, ${a}S ${ruon}, ${c}G ${-7 * ruon}, ${c + 40}L ${-7 * ruon}, ${d + 60}G 0` } : {}) },
    cabin: { o: `17.3333 ${13.3333 + v}`, up: "than", ty: `${T}L 0, ${T + 70}S ${n(-0.3 * lun)}, ${a + 30}G ${n(0.2 * lun)}, ${b + 40}L ${n(0.2 * lun)}, ${c + 30}G ${n(-0.15 * lun)}, ${d + 40}G 0` },
    banh,
  };
};
/** Phần khuyết cho dấu tròn bán kính 4 ở (4, 4): dùng cho check, clock. */
export const TRON = {
  v: 0.6667, vD: 0.6525, noc: 13.6067, vai: 12.4485,
  nen: [1.5293, "M1.5293 11.6016C2.6394 12.2769 3.9413 12.6667 5.3333 12.6667C9.3795 12.6667 12.6667 9.3785 12.6667 5.3333C12.6667 5.0515 12.6495 4.7736 12.6185 4.5", 4.5],
  to: "M0 10.3609C1.3378 11.7799 3.2356 12.6667 5.3369 12.6667C9.3831 12.6667 12.6702 9.3785 12.6702 5.3333C12.6702 4.6402 12.5737 3.9693 12.3934 3.3333",
  toD: "M0 10.3632C1.3376 11.7809 3.2332 12.6667 5.3333 12.6667C9.3795 12.6667 12.6667 9.3785 12.6667 5.3333C12.6667 4.6354 12.5688 3.96 12.3861 3.3201",
  ho: den("dau", TRONG(5.3333, 5.3333, 7.0667)),
};
export const DIA = TRONG(5.3333, 5.3333, 5.3333);

const TICH = "M3 5.3333L4.6667 7L7.6667 3.6667";
// Dấu chạm hai mép 0 bên trái và bên trên: rút lại thì nhích lên lấy đà, rồi ấn chéo xuống nóc xe.
export default {
  y: "Dấu co lại rút ngắn nét tích, ấn xuống vẽ vụt nét tích ra, thùng xe lún trên giảm xóc, buồng lái lún trễ, rồi cả xe nẩy lên và đứng yên, bánh bám đất",
  spec: spec(900, {
    dau: { o: "5.3333 5.3333", s: "150O .84, 190G .84, 390S 1, 430G 1, 610G .97, 770G 1", r: "150O -18, 190G -18, 390S 9, 430G 9, 610G -1, 770G 0", tx: "2L .16, 150O -.2667, 190G -.2667, 390S .2, 430G .2, 610G .1333, 898.6L .1333, 899.3L 0", ty: "2L .16, 150O -.4667, 190G -.4667, 390S .7333, 430G .7333, 590G .1333, 898.6L .1333, 899.3L 0" },
    tich: { o: "5.3333 5.3333", up: "dau", d: "150O .24, 190G .24, 375G 0" },
    ...nhunXe(240, { v: 0.6667 }),
  }, { tron: true }),
  ve: xeTai(TRON, (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t")),
};
