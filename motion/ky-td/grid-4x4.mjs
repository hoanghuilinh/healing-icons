import { khungCui, VE } from "../ky/grid-4x4.mjs";
const le = { ty: "9S -4.8, 15L -4.8, 20S 3.4, 25L 3.4, 30S -4.8, 35L -4.8, 39F .8, 42L .8, 50S 0" }, giua = { ty: "9S 3.4, 15L 3.4, 20S -4.8, 25L -4.8, 30S 3.4, 35L 3.4, 39F .8, 42L .8, 50S 0" };
export default {
  y: "Khung go đổi vế: hai sợi dọc ngoài nhấc vọt lên, sợi giữa thụt xuống mở miệng vải cho sợi ngang phóng qua ra tận ngoài khung, ba sợi dọc đổi vế cho nhau đón sợi kế, ba lượt như vậy rồi tất cả sập về một nhịp",
  spec: khungCui(1000, {
    ngang: {
      a: { dau: "9S -11, 11L -11, 15F 5.2, 17L 5.2, 24S 0", duoi: "9S -3, 11L -3, 16S 1, 24S 0" }, b: { dau: "9L 0, 19S -11, 21L -11, 25F 5.2, 27L 5.2, 34S 0", duoi: "9L 0, 19S -3, 21L -3, 26S 1, 34S 0" },
      c: { dau: "19L 0, 29S -11, 31L -11, 35F 5.2, 37L 5.2, 45S 0", duoi: "19L 0, 29S -3, 31L -3, 36S 1, 45S 0" },
    },
    doc: { 1: le, 2: giua, 3: le }, ban: { ty: "35L 0, 39F .8, 42L .8, 50S 0" },
  }),
  ve: VE,
};
