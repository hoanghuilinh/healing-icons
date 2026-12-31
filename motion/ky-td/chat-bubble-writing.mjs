import { spec } from "./_td.mjs";
import goc, { baSang } from "../ky/chat-bubble-writing.mjs";
export default {
  y: "Ba chấm mờ và nhỏ đi, rồi một đốm sáng chạy từ trái sang phải, tới chấm nào chấm đó phồng to sáng rực rồi dịu lại, bong bóng phồng dần và nghiêng theo đốm sáng từ trái sang phải quanh đỉnh đuôi rồi thở xẹp, bật thẳng về",
  spec: spec(940, {
    ...baSang(10.6667, [255, 390, 525], { to: 1.6, dau: 120, qua: 135, het: 860 }),
    than: { o: "3 21.6667", sx: "130G 1.05, 525G 1.1, 580L 1.1, 760G .98, 900G 1", sy: "130G .88, 525G 1.14, 580L 1.14, 760G .97, 900G 1", ty: "130L 0, 525G -1.7, 580L -1.7, 760G .1, 900G 0", r: "130G -2, 255G -6, 285L -6, 525S 7, 580L 7, 760G -1.5, 900G 0" },
  }),
  ve: goc.ve,
};
