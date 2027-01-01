import { spec } from "./_td.mjs";
import goc, { haiCoc } from "../ky/arrows-expand-diagonal-2.mjs";
const DUR = 1150;
const bat = (tre, ben) => { const m = (s) => s.replace(/@([\d.]+)/g, (_, t) => (+t + tre).toFixed(2)); return {
  mui: m("133.33S -1.85, @150L -1.85, @216.67F 3.4, @250O 3.8, @366.67S -1.7, @400L -1.7, @500F 6, @550O 6.6, @633.33L 6.6, @850S -.7, @1030S 0"),
  duoi: m("133.33S -1.6, @166.67L -1.6, @233.33F 1.4, @266.67O 2, @366.67S -1.8, @416.67L -1.8, @516.67F 1.8, @566.67O 2.8, @650L 2.8, @866.67S -.6, @1030S 0"),
  cup: m("133.33S 6, @150L 6, @233.33F -8, @366.67S 8, @400L 8, @516.67F -9, @650S 4, @800S 0"),
  nghieng: m(`@450L 0, @550S ${10 * ben}, @633.33S ${-8 * ben}, @716.67S ${6 * ben}, @800S ${-3 * ben}, @900S 0`),
}; };
export default {
  y: "Hai mũi tên như hai đầu hề trong hộp lò xo: nén lại, bật ra một nhịp, rơi về nén chặt hơn rồi phóng vọt ra ngoài khung, cổ giãn dài, hai đầu lắc lư qua lại trên lò xo rồi bị kéo về chỗ",
  spec: spec(DUR, haiCoc(DUR, bat(0, 1), bat(33.33, -1), 0.35), { tron: true }),
  ve: goc.ve,
};
