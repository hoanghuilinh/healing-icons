import { spec, net, mo } from "./_dung.mjs";
import { sauLop, to } from "./clone.mjs";
// Tờ đặc nằm trước ba góc nét đứt: trên phải, trên trái, dưới trái. Chân góc chui dưới tờ nên luôn bị khoét bằng chính tờ đang động.
const T = to("to", 7.6667, 7.6667), MANH = [["mb", "M12.3333 3H13.6667a2.6667 2.6667 0 0 1 2.6667 2.6667V7.6667"], ["ma", "M3 7V5.6667a2.6667 2.6667 0 0 1 2.6667-2.6667H7"], ["md", "M7.6667 16.3333H5.6667a2.6667 2.6667 0 0 1-2.6667-2.6667V12.3333"]];
const manh = (c) => MANH.map(([p, d]) => net(p, d, c)).join("");
export default {
  y: "Mảnh ghép: tờ trước lùi lấy đà rồi húc chéo lên, ba góc nét đứt văng xoè ra ba hướng, rồi từng góc bay về lắp cạch vào chỗ, mỗi cú cạch tờ trước bị hích một nhịp",
  spec: spec(950, {
    to: { o: "14.3333 14.3333", tx: "130O 1.5, 215F -2.5, 330O .9, 480L .9, 500L .9, 560O -.1, 570L -.1, 630O .9, 800G 0", ty: "130O 1.5, 215F -2.5, 330O .9, 500L .9, 560O 1.5, 630O .5, 640L .5, 690O 1, 830G 0" },
    mb: { o: "14.6667 5", tx: "205L 0, 340O 4.7, 400L 4.7, 500F 0, 560O -.5, 700G 0", ty: "205L 0, 340O -1.9, 400L -1.9, 500F 0", r: "205L 0, 340O -36, 400L -46, 500S 0, 560O 5, 700G 0" },
    md: { o: "5 14.6667", ty: "205L 0, 350O 4.7, 470L 4.7, 570F 0, 630O -.5, 770G 0", tx: "205L 0, 350O -1.9, 470L -1.9, 570F 0", r: "205L 0, 350O 36, 470L 50, 570S 0, 630O -5, 770G 0" },
    ma: { o: "5 5", tx: "205L 0, 330O -1.3, 540L -1.3, 640F 0, 700O .5, 850G 0", ty: "205L 0, 330O -1.3, 540L -1.3, 640F 0, 700O .5, 850G 0", r: "205L 0, 330O -9, 540L -14, 640F 0" },
  }, { tron: true }),
  ve: {
    outline: sauLop([T], 0, manh(2), "k") + T.net(1),
    "outline-duo": mo(0.3, T.to(0, 2)) + T.net(1) + sauLop([T], 0, manh(1), "k"),
    fill: manh(2) + T.to(1, 1),
    "fill-duo": mo(0.4, T.to(1, 2)) + sauLop([T], 1, manh(1), "k"),
  },
};
