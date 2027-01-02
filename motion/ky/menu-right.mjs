import { spec, net } from "./_dung.mjs";
import { veVach } from "./menu.mjs";
// ===== Ba nan quạt giấy, chốt quạt ở đầu phải =====
/** tren, giua, duoi: mốc ba nan (ty dồn về chốt, r quanh đầu phải); quat: mốc cả quạt quanh chốt. */
export const quatXep = (dur, { tren, giua, duoi, quat }) => ({
  spec: spec(dur, { tren: { o: "21 5", up: "quat", ...tren }, giua: { o: "21 12", up: "quat", ...giua }, duoi: { o: "21 19", up: "quat", ...duoi }, quat: { o: "21 12", ...quat } }),
  ve: veVach([(c) => net("tren", "M3 5H21", c), (c) => net("giua", "M3 12H21", c), (c) => net("duoi", "M13 19H21", c)], [1], [1]),
});
export default {
  y: "Quạt xếp: ba nan khép lại lấy đà, rồi chụm đầu phải về chốt và xoè đầu trái ra thành cánh quạt, phẩy lên một cái, phẩy xuống một cái, rồi gập lại thành ba vạch ngang",
  ...quatXep(880, {
    tren: { ty: "40L 0, 280S 3.5, 560L 3.5, 740S -.2, 850S 0", r: "95S -3, 290S 16, 560L 16, 740S -1.5, 850S 0" },
    giua: { r: "0L 0" },
    duoi: { ty: "40L 0, 280S -3.5, 560L -3.5, 740S .2, 850S 0", r: "95S 4, 290S -19, 560L -19, 740S 2, 850S 0" },
    quat: { r: "230L 0, 360S 7, 510S -10, 650S 2, 780S 0" },
  }),
};
