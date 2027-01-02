import { khungCui, VE } from "../ky/grid-4x4.mjs";
// Mỗi lúc chỉ một phía cử động: miệng vải mở, thoi lao qua rồi về khít, sau đó sợi dọc mới đổi vế. Cả sợi trượt nguyên chiều dài (dau và duoi chung mốc) nên lưới luôn đủ sáu nét.
const le = { ty: "6S -3, 18L -3, 24S 3, 35L 3, 40F .8, 43L .8, 51S 0" }, giua = { ty: "6S 3, 18L 3, 24S -3, 35L -3, 40F .8, 43L .8, 51S 0" };
const t1 = "4L 0, 7S -.8, 11F 5.2, 12L 5.2, 19S 0", t2 = "21L 0, 24S -.8, 28F 5.2, 29L 5.2, 36S 0", b = { dau: t1, duoi: t1 }, ac = { dau: t2, duoi: t2 };
export default {
  y: "Khung go đổi vế: hai sợi dọc ngoài nhấc lên, sợi giữa thụt xuống mở miệng vải, sợi ngang giữa lao vọt ra ngoài khung rồi về khít, ba sợi dọc đổi vế cho nhau thì hai sợi ngang trên dưới lao theo chiều ngược lại, rồi tất cả sập về một nhịp",
  spec: khungCui(1000, { ngang: { a: ac, b, c: ac }, doc: { 1: le, 2: giua, 3: le }, ban: { ty: "35L 0, 40F .8, 43L .8, 51S 0" } }),
  ve: VE,
};
