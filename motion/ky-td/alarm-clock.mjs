import { spec } from "./_td.mjs";
import goc from "../ky/alarm-clock.mjs";
// Chuông gõ vào thân rồi bật ra ngoài, hai bên thay phiên trong lúc thân bay.
const go = (ds, h, da) => `130S ${-h * 0.3 * da}, ` + ds.map(([t, m]) => `${t - 55}G ${(-0.45 * h * m).toFixed(2)}, ${t}F ${(h * m).toFixed(2)}`).join(", ") + `, ${ds.at(-1)[0] + 90}O 0`;
const GT = [[235, 1], [385, 1], [535, 1]], GP = [[310, 1], [460, 1], [610, 0.8]];
export default {
  y: "Chuông reo inh ỏi làm cả đồng hồ nhảy dựng khỏi mặt bàn hai lần, lần đầu ngả sang trái, rơi chạm một chân rồi bật tiếp cao hơn ngả sang phải, hai chuông thay nhau gõ liên hồi, rơi xuống lún rồi yên",
  spec: spec(1000, {
    root: { o: "12 21.3333", r: "130S 2.5, 260S -9, 385F -6, 430S 0, 560S 9, 690F 4, 790S -1.5, 900G 0", ty: "130L 0, 265O -3, 385F -.8, 430S 0, 565O -3.6, 690F -.5, 750S 0", sy: "130S .87, 220O 1, 385L 1, 430O .9, 500O 1, 690L 1, 750O .9, 860G 1.02, 950G 1" },
    ct: { o: "3.3333 3.3333", tx: go(GT, 1, 1), ty: go(GT, 1, 1) },
    cp: { o: "20.6667 3.3333", tx: go(GP, -1, 1), ty: go(GP, 1, 1) },
  }),
  ve: goc.ve,
};
