import { spec } from "./_td.mjs";
import goc from "../ky/layout-bottom.mjs";
export default {
  y: "Que trong hộp: hộp nhấc khỏi chỗ chao sang trái rồi dốc hẳn sang phải, que trượt dồn cộc vào góc phải, đà hất que dựng chổng gần đứng trong hộp, hộp rơi xuống lắc trả thì que đổ cộc xuống đáy, nẩy nhẹ rồi nằm ngay",
  spec: spec(1020, {
    hop: { o: "12 12", r: "150S -8, 335G 24, 375O 26, 410L 26, 620S -7, 780S 2, 910S 0", ty: "150S .5, 335O -2.6, 430L -2.6, 612F .9, 740S 0", tx: "335L 0, 385O .8, 610S 0" },
    que: { o: "17.6667 16.3333", up: "hop", tx: "160S -1.3, 205L -1.3, 350F 1.35, 470L 1.35, 650S -.6, 800S 0", ty: "205L 0, 350F 1.3, 480L 1.3, 640S .9, 680O 1.2, 810S 0", r: "342L 0, 490O 46, 515L 46, 640F -1, 700O 5, 790F 0" },
  }),
  ve: goc.ve,
};
