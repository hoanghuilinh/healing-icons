import { spec } from "./_td.mjs";
import goc, { HAI, loXo } from "../ky/arrow-triangle-line-expand-diagonal-3.mjs";
import { haiMui, ganCong } from "../ky/arrow-triangle-line-expand-diagonal.mjs";
// Lúc thân đang thẳng (400 ms) thì lật mọi nấc cong qua trục chéo, nên lần dội lại oằn ngược chiều mà không phải vẽ thêm nét.
const lat = (o) => { for (const k in o) if (/^u\d/.test(k)) Object.assign(o[k], { r: "400L 0, 401L -90", sy: "400L 1, 401L -1" }); return o; };
const DUR = 1200, MUI = "200S -2.75, 222S -2.4, 255S -2.75, 340F 8.2, 385O 8.6, 410L 8.6, 540F -1.6, 600O -2.3, 720O 2.6, 880S -.09, 1060S 0";
export default {
  y: "Thân oằn chữ S như lò xo bị nén chặt, bung thẳng ném hai đầu ra ngoài khung, dài quá đà nên bị giật ngược về, thân oằn sang chiều bên kia rồi bung thêm một nhịp nhỏ và nằm yên",
  spec: spec(DUR, lat(ganCong(DUR, HAI, haiMui(DUR, HAI, [{ mui: MUI }, { mui: MUI }]), loXo(DUR, MUI))), { tron: true }),
  ve: goc.ve,
};
