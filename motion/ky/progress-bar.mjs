import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Kim chỉ là người chấm mốc: nhảy tới đâu gõ xuống ống, vạch bên trong chạy tới đúng chỗ đó =====
const ONG = "M19 11.6667H5C2.7909 11.6667 1 13.4575 1 15.6667 1 17.8759 2.7909 19.6667 5 19.6667H19C21.2092 19.6667 23 17.8759 23 15.6667 23 13.4575 21.2092 11.6667 19 11.6667Z", DAC = "M19 10.6667H5c-2.7573 0-5 2.2427-5 5s2.2427 5 5 5H19c2.7573 0 5-2.2427 5-5s-2.2427-5-5-5Z";
const KIM = "M12.5387 6.736 14.8813 3.3627C15.1827 2.928 14.872 2.3333 14.3427 2.3333H9.6587C9.1293 2.3333 8.8187 2.928 9.12 3.3627L11.4627 6.736C11.724 7.112 12.2773 7.112 12.5387 6.736Z";
const KIMD = "M12 8C11.4493 8 10.936 7.732 10.628 7.284L8.2853 3.8787C7.9413 3.3787 7.9053 2.7347 8.1933 2.2 8.4813 1.6653 9.0426 1.332 9.6586 1.332H14.3413C14.956 1.332 15.5173 1.664 15.8066 2.2 16.096 2.736 16.0586 3.3787 15.7146 3.8787L13.3733 7.2827C13.0653 7.7307 12.552 7.9987 12.0013 7.9987Z";
const vach = ([x]) => `M5 15.6667H${+(12 + x).toFixed(2)}`;
/** kim: mốc kim (xoay quanh mũi); ong: mốc ống bị gõ; day: mốc đầu vạch chạy thêm bao nhiêu (mang cả vạch theo ống). */
export const chamMoc = (dur, { kim, ong, day, nac = 0.35 }) => {
  const f = doc("tx", day, dur), P = dangNe(dur, "v", (t) => [f(t)], [nac], { up: "ong", tranh: Object.values(ong) }), v = (c) => lopDang(P, vach, "net", c);
  return {
    spec: spec(dur, { ...P.bp, ong: { o: "12 15.6667", ...ong }, kim: { o: "12 7", ...kim } }, { tron: true }),
    ve: {
      outline: v(2) + net("ong", ONG) + net("kim", KIM, 2),
      "outline-duo": mang("ong", ONG, 2, 'opacity=".3"') + mang("kim", KIM, 2, 'opacity=".3"') + v(1) + net("ong", ONG) + net("kim", KIM),
      fill: khoet(v("#000"), mang("ong", DAC)) + mang("kim", KIMD, 2),
      "fill-duo": mang("ong", DAC, 2, 'opacity=".4"') + mang("kim", KIMD) + v(1),
    },
  };
};
export default {
  y: "Chấm mốc: kim chỉ lùi lấy đà, nhảy vụt sang phải gõ xuống ống một cái, ống lún, vạch bên trong phóng dài theo tới đúng dưới mũi kim, rồi kim nhảy về gõ nhẹ vào mốc cũ và vạch co lại theo",
  ...chamMoc(960, {
    kim: { tx: "120S -1.4, 150L -1.4, 325S 6.6, 540L 6.6, 720S 0", ty: "120S .4, 150L .4, 235S -.7, 300S -.5, 345F 1.8, 385S 2.5, 405L 2.5, 480S 0, 540L 0, 630S -.7, 700S -.4, 735F 1.8, 770S 2.2, 785L 2.2, 890S 0", r: "120S -8, 150L -8, 235S 12, 325S 0, 540L 0, 630S -12, 720S 0" },
    ong: { ty: "340L 0, 385S 1, 405L 1, 500S -.3, 585S 0, 732L 0, 770S .6, 785L .6, 890S 0" },
    day: "345L 0, 495S 7.3, 525L 7.3, 605S 6.6, 735L 6.6, 860S -.35, 920S 0",
  }),
};
