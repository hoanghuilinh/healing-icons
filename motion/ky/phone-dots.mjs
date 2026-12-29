import { spec } from "./_dung.mjs";
import { baCham } from "./folder-dots.mjs";
import { veNghe, hichNghe } from "./phone-check.mjs";
const C = baCham(13, 4), DUR = 880;
export default {
  y: "Ba chấm nhún xuống rồi nhảy lần lượt như làn sóng, chấm cuối bật lên làm đầu ống nghe nhún theo một cái rồi nằm yên",
  spec: spec(DUR, {
    ...C.bp(DUR, { cao: [1.9, 2.1, 1.9], lun: 0.85 }),
    nghe: hichNghe(C.nhip(2).roi + 50),
  }, { tron: true }),
  ve: veNghe(C.ve),
};
