import { spec } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { veHopVach } from "./layout-bottom.mjs";
const X1 = 6.3333, X2 = 17.6667, Y = 7.6667, DAI = X2 - X1, DO = 180 / Math.PI;
/** Mành treo hai dây: trai, phai là mốc đầu trái, đầu phải của vạch thả xuống bao nhiêu (dương là xuống). Vạch không dài ra ngắn lại, chỉ dời và nghiêng. tu: lúc mành đã nằm phẳng dưới đáy; từ đó độ lệch hai đầu chỉ còn 0,7 cho khỏi thành rung. */
export const manh = (dur, { trai, phai, hop, tu }) => {
  const [L, R] = [trai, phai].map((m) => doc("tx", m, dur));
  return { spec: spec(dur, { hop: { o: "12 12", ...hop }, ...nhe({ vach: { o: `12 ${Y}`, up: "hop", ty: ghi((t) => (L(t) + R(t)) / 2, dur), r: ghi((t) => Math.asin(((t > tu ? 0.7 : 1) * (R(t) - L(t))) / DAI) * DO, dur) } }) }), ve: veHopVach((v) => v("vach", `M${X1} ${Y}H${X2}`)) };
};
export default {
  y: "Mành sáo lệch dây: dây trái tuột trước nên vạch đổ nghiêng, dây phải tuột theo, mành rơi tới gần đáy thì căng dây khựng lại giật hộp xuống, rồi hai tay thay nhau rút dây, bên phải lên trước, bên trái vượt theo, tới nóc thì hộp bị nhấc nẩy và vạch nằm ngang lại",
  ...manh(940, {
    tu: 350,
    trai: "120S -.5, 300S 8.4, 420L 8.4, 535G 2.4, 590L 2.4, 680O -.7, 820S 0",
    phai: "130S -.5, 335S 8.4, 360L 8.4, 470G 4.6, 515L 4.6, 620G -.9, 660L -.9, 820S 0",
    hop: { ty: "300L 0, 395O 1.5, 430L 1.4, 540S 0, 600L 0, 690O -1.3, 860S 0" },
  }),
};
