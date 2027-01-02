import { khungCui, VE } from "../ky/grid-4x4.mjs";
// Bản này không sợi nào rút ngắn: cả sợi trượt nguyên chiều dài (dau và duoi chung mốc), dừng lúc đầu sợi còn nằm trong sợi dọc ngoài cùng nên lưới luôn đủ sáu nét.
const le = { ty: "7S -4, 15L -4, 21S 4, 29L 4, 36F .8, 40L .8, 49S 0" }, giua = { ty: "7S 4, 15L 4, 21S -4, 29L -4, 36F .8, 40L .8, 49S 0" };
const thoi = "5L 0, 9S -.8, 14F 4.6, 17L 4.6, 20L 4.4, 27S -4.6, 30L -4.6, 37S .7, 41L .7, 50S 0", s = { dau: thoi, duoi: thoi };
export default {
  y: "Khung go đổi vế: hai sợi dọc ngoài nhấc vọt lên, sợi giữa thụt xuống mở miệng vải, sợi ngang lao qua so le ra tận ngoài khung, ba sợi dọc đổi vế cho nhau thì sợi ngang lao ngược lại, rồi tất cả sập về một nhịp",
  spec: khungCui(1000, { ngang: { a: s, b: s, c: s }, doc: { 1: le, 2: giua, 3: le }, ban: { ty: "31L 0, 36F .8, 40L .8, 49S 0" } }),
  ve: VE,
};
