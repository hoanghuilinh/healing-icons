import { spec, doc } from "./_td.mjs";
import goc, { quayCau } from "../ky/user-globe.mjs";
const DUR = 980, X = 15.3333, Y = 8.6667;
const TX = "160O -.4, 220L -.4, 450O -2, 610L -2, 820G .2, 930G 0", TY = "160O .5, 220L .5, 450O -2.9, 610L -2.9, 820G .3, 930G 0";
const CX = "160O -.1, 440S 1.8, 580L 1.7, 800G -.1, 910G 0", CY = "160O .6, 440S -2, 580L -1.9, 800G .2, 910G 0", CS = "160O .93, 440S 1.12, 580L 1.11, 800G .99, 910G 1";
const [tx, ty, cx, cy, cs] = [["tx", TX], ["ty", TY], ["tx", CX], ["ty", CY], ["s", CS]].map(([k, m]) => doc(k, m, DUR));
export default {
  y: "Quả địa cầu bị kéo ngược rồi bốc cao lên vừa quay vụt vừa ngả trục, kinh tuyến trôi từ mép này sang mép kia, người đang cúi vươn dài cổ ngước nhìn theo, cầu đáp về thì đầu hạ xuống",
  spec: spec(DUR, {
    // Tâm đầu người đổi về hệ của quả cầu đang bay, để kinh tuyến mới vẫn dừng đúng trước đầu.
    ...quayCau(DUR, "160O -.14, 600S 2.1, 800G 1.97, 920G 2", (t) => [X + (6.7347 + tx(t) - cx(t) - X) / cs(t), Y + (12.5 + ty(t) - cy(t) - Y) / cs(t)], (t) => 5.95 / cs(t)),
    cau: { o: `${X} ${Y}`, r: "160O -9, 500S 16, 800G -2, 920G 0", s: CS, tx: CX, ty: CY },
    dau: { o: "6.7347 12.3333", tx: TX, ty: TY },
    vai: { o: "6.7347 22.5", sy: "160O .9, 220L .9, 450O 1.2, 610L 1.2, 820G .97, 930G 1", r: "220L 0, 450O -8, 610L -8, 820G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
