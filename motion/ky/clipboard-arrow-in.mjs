import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { veBang, boKep } from "./clipboard-content.mjs";
// Viền bảng hở bên phải; hai đầu hở nằm cuối nét, nên kênh d rút chúng lại được cho mũi tên lọt qua.
const V1 = chia("M15.6667 3.6667H17C18.4733 3.6667 19.6667 4.86 19.6667 6.3333V9.6667");
/** Viền từ kẹp vòng qua trái xuống đáy, nối tiếp phần cuoi (góc dưới phải); chẻ cung để kênh d rút đúng độ dài. */
export const V2 = (cuoi) => chia(`M8.3333 3.6667H7C5.5267 3.6667 4.3333 4.86 4.3333 6.3333V19C4.3333 20.4733 5.5267 21.6667 7 21.6667H17${cuoi}`);
const MUI = "M14.6667 10L11 13.6667L14.6667 17.3333", CAN = "M11.3333 13.6667H19.6667";
/** Bảng hở bên phải, xoay quanh o ("12 3.6667" là treo ở kẹp, "12 22" là đứng trên đáy); b: các kênh của cả bảng; r1, r2: hai đầu hở của viền rút lại (0 đến 1); cua: cửa khoét ở mép phải bản Fill (sy cao thêm, sx sâu vào lòng bảng, tx dời ra ngoài). */
export const bangHo = (o, b, r1, r2, cua = {}) => ({ cua: { o: "19.6667 13.6667", up: "bang", s: "0L 1", ...cua }, bang: { o, ...b }, v1: { o, ...b, ...(r1 ? { d: r1 } : {}) }, v2: { o, ...b, ...(r2 ? { d: r2 } : {}) } });
export default {
  y: "Mũi tên lùi ra lấy đà rồi lao vào lòng bảng, hích phần dưới tấm bảng văng sang trái quanh cái kẹp như bảng treo trên tường, kẹp rung lách cách, bảng đu về và nằm yên",
  spec: spec(900, {
    ten: { o: "15 13.6667", tx: "140O 2.2, 170L 2.2, 325F -3.2, 420O -4.4, 475L -4.4, 660G .5, 790G 0" },
    ...bangHo("12 3.6667", { r: "315L 0, 420O 8, 465L 8, 630G -3, 780G 0", tx: "315L 0, 420O -.6, 465L -.6, 630G .2, 780G 0" }, undefined, undefined, { sx: "260L 1, 400O 2, 490L 2, 700G 1" }),
    ...boKep({ r: "320L 0, 380O -10, 455G 4, 530G -8, 605G 6, 695G -3, 780G 0", mo: [[320, 370, 690, 780]] }),
  }, { tron: true }),
  // Fill: khe quanh mũi tên đi theo mũi tên, khe ở miệng bảng đi theo bảng.
  ve: veBang({ vien: [["v2", V2("C18.4733 21.6667 19.6667 20.4733 19.6667 19V17.6667")], ["v1", V1]], lo: netDen("ten", MUI, 6) + netDen("ten", CAN, 6) + netDen("cua", "M18 13.6667H19.6667", 6) }, (c) => net("ten", MUI, c) + net("ten", CAN, c)),
};
