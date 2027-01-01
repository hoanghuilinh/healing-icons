import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { hinhTheo, veTheo } from "./follow-obj-down.mjs";
import { noi } from "./follow-obj-up.mjs";
export const H = hinhTheo([-1, 0]);
/** Tấm đứng trên sàn y = 21,33 như quân cờ: r là góc ngả (âm là ngả sang trái), chan là quãng chân trượt ngang. Chân tựa là góc dưới phía ngả. */
export const nga = (dur, { r, chan }) => {
  const R = doc("tx", r, dur), X = doc("tx", chan, dur), D = H.vat.day / 2 - 1.3333, L = H.vat.dai / 2 - 1.3333;
  return khung(dur, H.vat.tam.join(" "), undefined, (t) => { const g = (R(t) * Math.PI) / 180, c = Math.cos(g), s = Math.sin(g), h = s < 0 ? 1 : -1; return { r: R(t), tx: X(t) + L * s + h * D * (c - 1), ty: L * (1 - c) - D * Math.abs(s) }; });
};
export const huc = (dur, ten, vat) => spec(dur, { ...tenKeo(dur, H.ten, ten), vat: nga(dur, vat) }, { tron: true });
const DUR = 960;
export default {
  y: "Mũi tên co người lùi lại rồi húc vào ngực quân cờ cao, quân cờ ngả ngửa ra sau, chân trượt lên phía trước, chơi vơi tưởng đổ rồi gượng bật dậy, quá đà chúi tới cụng lại mũi tên một cái, rồi đứng thẳng",
  spec: huc(DUR, {
    mui: "165S -2.6, 200L -2.6, 290F 1.55, 380O 1.65, 475L 1.6, 585G 1.45, 690O -1.9, 850G 0", duoi: "165S -.8, 205L -.8, 305F 1.4, 390O 1.7, 475L 1.7, 590G 1.5, 710O -1, 860G 0", cup: "200L 0, 285F 12, 400G 0",
  }, { r: "288L 0, 410O -19, 480S -17.5, 590F 4.5, 625O 5.5, 760S -1, 860S 0", chan: "288L 0, 410O 2.25, 480S 2.1, 590F -.2, 760S 0" }),
  ve: noi(veTheo(H), H.ten),
};
