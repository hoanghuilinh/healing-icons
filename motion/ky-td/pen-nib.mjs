import { spec } from "./_td.mjs";
import goc, { tachNgoi } from "../ky/pen-nib.mjs";
const DUR = 980;
export default {
  y: "Ngòi lún mạnh xuống đế, mực trong khe rút về tụ to ở lỗ, rồi cả ngòi phóng vọt lên khỏi khung, mực chạy ra đầu ngòi xé hai cánh choãi rộng, rơi xuống hai cánh sập khép bóp lỗ xẹp lại, nhún rồi yên",
  spec: spec(DUR, tachNgoi(DUR, {
    muc: "180S .92, 215L .92, 300G 0", het: 294, tach: "294L 0, 415O 11, 480L 11, 610F 0", lo: "180S 1.4, 215L 1.4, 350G 1.04, 415L 1.1, 480L 1.1, 580F .8, 615L .8, 750O 1.12, 870G 1",
    root: { ty: "180S 1.8, 215L 1.8, 410O -3.3, 480L -3.2, 615F 1.2, 760G -.4, 910G 0", sy: "180S .92, 215L .92, 330O 1.04, 480G 1, 610L 1, 660O .93, 800G 1" }, de: { ty: "215L 0, 410O .5, 480L .5, 610F 0", sx: "180S 1.06, 215L 1.06, 410O .9, 480L .9, 610F 1.08, 760G 1" },
  }), { tron: true }),
  ve: goc.ve,
};
