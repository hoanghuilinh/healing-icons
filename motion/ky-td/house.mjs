import { spec } from "./_td.mjs";
import goc from "../ky/house.mjs";
const TUONG = [[180, "O", 0.55], [350, "O", 1.06], [500, "G", 0.98], [640, "F", 0.9], [725, "O", 0.52], [890, "G", 1.05], [1030, "G", 1]];
export default {
  y: "Nhà nhún sâu rồi nhảy hẳn lên khỏi mặt đất, nghiêng một chút, rơi xuống mái sụp theo rồi tường đẩy mái về chỗ",
  spec: spec(1080, {
    root: { o: "12 22.6667", ty: "180G 0, 400O -4.5, 470G -4.35, 640F 0", r: "180G 0, 400O -8, 640F 0", sx: "180O 1.06, 380O .95, 640F 1, 725O 1.08, 890G .98, 1030G 1" },
    cot: { o: "12 18.6667", sy: TUONG.map(([t, e, v]) => `${t}${e} ${v}`).join() },
    mai: { o: "12 8.9947", ty: TUONG.map(([t, e, v]) => `${t}${e} ${+(9.672 * (1 - v)).toFixed(3)}`).join() },
  }),
  ve: goc.ve,
};
