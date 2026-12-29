import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { DAU, DAUT } from "./circle-user-check.mjs";
/** Người trong một khung kín (lục giác, khiên) ở bốn style. Thân vẽ dài thêm xuống dưới rồi cắt theo khung, nên người thụp, trồi, ngả mà không hở chân.
 *  vien: đường giữa nét khung; vanh: nét khung bản Fill; dia: mảng khung bản Fill Duo; than, thanT: vai bản nét, bản tô; dau, dauT: đầu. */
export const veKhung = ({ vien, vanh, dia, than, thanT, dau = DAU, dauT = DAUT }) => {
  const ngoai = (d, w = 0) => den("vong", `M-40-40h98v98h-98z${d}`, `fill-rule="evenodd"${w ? ` stroke="#000" stroke-width="${w}"` : ""}`);
  const nguoi = (c) => khoet(ngoai(vien), net("than", than, c), "a") + net("dau", dau, c), nguoiT = (c, w) => khoet(ngoai(dia, w), mang("than", thanT, c), "a") + mang("dau", dauT, c);
  return {
    outline: nguoi(2) + net("vong", vien),
    "outline-duo": khoet(den("dau", dau) + den("than", than), mang("vong", vien, 2, 'opacity=".3"')) + nguoi(1) + net("vong", vien),
    fill: nguoiT(2, 0.2) + mang("vong", vanh, 1, 'fill-rule="evenodd"'),
    "fill-duo": mang("vong", dia, 2, 'opacity=".4"') + nguoiT(1, 0),
  };
};
const VIEN = "M15.25 11.473V6.527C15.25 5.814 14.87 5.155 14.253 4.797L10.003 2.332C9.382 1.972 8.617 1.972 7.996 2.332L3.747 4.797C3.13 5.155 2.75 5.814 2.75 6.527V11.473C2.75 12.186 3.13 12.845 3.747 13.203L7.997 15.668C8.618 16.028 9.383 16.028 10.004 15.668L14.254 13.203C14.871 12.845 15.25 12.186 15.25 11.473Z";
const VANH = "M9 16.6872C8.523 16.6872 8.046 16.5632 7.62 16.3172L3.37 13.8522C2.525 13.3612 2 12.4502 2 11.4732V6.52723C2 5.55023 2.525 4.63923 3.37 4.14923L7.62 1.68323C8.472 1.19023 9.528 1.19023 10.38 1.68323L14.63 4.14823C15.475 4.63923 16 5.55023 16 6.52723V11.4732C16 12.4502 15.475 13.3612 14.63 13.8512L10.38 16.3162C9.954 16.5632 9.477 16.6872 9 16.6872ZM9 2.81223C8.783 2.81223 8.566 2.86823 8.373 2.98023L4.123 5.44523C3.739 5.66823 3.5 6.08223 3.5 6.52623V11.4722C3.5 11.9162 3.739 12.3302 4.123 12.5542L8.373 15.0182C8.76 15.2432 9.24 15.2432 9.627 15.0182L13.877 12.5532C14.261 12.3302 14.5 11.9162 14.5 11.4722V6.52723C14.5 6.08323 14.261 5.66923 13.877 5.44523L9.627 2.98123C9.434 2.86923 9.217 2.81223 9 2.81223Z";
const DIA = "M7.61985 1.68365C8.47349 1.18879 9.52552 1.18879 10.3791 1.68365L14.6293 4.14873C15.4772 4.6407 16 5.5467 16 6.52749V11.4735C16 12.4536 15.4789 13.3599 14.6304 13.8522L10.3803 16.3173C9.52665 16.8121 8.47449 16.8122 7.62085 16.3174L3.37071 13.8523C2.52281 13.3603 2 12.4543 2 11.4735V6.52749C2 5.5467 2.5227 4.64077 3.3706 4.14879L7.61985 1.68365Z";
const DUR = 880;
export default {
  y: "Lục giác vặn ngược lấy đà lúc người thụp xuống, rồi xoay gọn một nấc như đai ốc và nhấc lên, đẩy người bên trong trồi lên ngẩng đầu, quá một chút rồi khớp cạnh",
  spec: spec(DUR, {
    vong: { o: "9 9", deu: 60, r: "150O -13, 185L -13, 470S 67, 630G 59, 770G 60", ty: "150O .7, 185L .7, 440G -.8, 500L -.8, 660G .15, 790G 0" },
    than: { o: "9 17", ty: "150O 1.05, 205L 1.05, 465G -1.25, 520L -1.25, 685G .2, 810G 0" },
    dau: { o: "9 7.75", up: "than", ty: "150O .3, 215L .3, 485G -.45, 540L -.45, 705G .15, 820G 0" },
  }, { tron: true }),
  ve: veKhung({
    vien: VIEN, vanh: VANH, dia: DIA,
    than: "M1.61 21L5.539 14.243C6.232 13.051 7.522 12.25 9 12.25C10.478 12.25 11.768 13.051 12.461 14.243L16.39 21",
    thanT: "M.3 21L4.4837 14.4978L4.89953 13.8513C5.72335 12.4463 7.25031 11.5005 9 11.5005C10.7493 11.5005 12.2759 12.4458 13.0999 13.8502L13.519 14.4968L17.7 21Z",
  }),
};
