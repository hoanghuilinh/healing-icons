import { spec } from "./_td.mjs";
import goc, { haiNet } from "../ky/pen-writing-2.mjs";
const DUR = 1080;
export default {
  y: "Bút tung lên lật hẳn sang bên phải gạt sạch hai dòng cũ, đáp ngòi ngoài mép giấy rồi kéo hai nét về phía mình: một nét dài ở dưới, nhảy cao lên một nét ngắn ở trên, xong tung ngược trở về cắm đúng chỗ",
  spec: spec(DUR, haiNet(DUR, {
    x: "70S -1, 286S 19.2, 290L 19.2, 440G 9.17, 555G 19.2, 566L 19.2, 648G 13.83, 890S -.4, 1030G 0",
    y: "70S .3, 185S -2, 286S 0, 440L 0, 500O -5.6, 555F -4.6667, 648L -4.6667, 740O -5.6, 890G .4, 1030G 0",
    r: "70S 8, 286S -104, 290L -104, 440G -76, 555G -110, 648G -92, 890S 7, 1030G 0",
    quet: [25, 150], dai: [290, 440], ngan: [566, 648], bien: [-2.3, 26.3],
  }), { tron: true }),
  ve: goc.ve,
};
