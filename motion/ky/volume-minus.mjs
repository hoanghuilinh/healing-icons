import { spec, net } from "./_dung.mjs";
import { loa, mieng, TRON } from "./volume-plus.mjs";
// Dấu trừ là một nét liền: d rút một đầu, tx dời đúng nửa phần đã rút nên luôn co và dài ra quanh tâm, độ dày và đầu tròn không đổi.
const TRU = "M17.25 9H12.25";
const RUT = { d: "0L -.007, 860L -.007" };
export default {
  y: "Dấu trừ dài ra lấy đà rồi co ngắn về giữa, loa mất hơi xẹp miệng nhỏ lại theo nhịp co, rồi dấu kéo dài trở lại và màng loa căng về",
  spec: spec(860, {
    tru: { o: "14.75 9", d: "160L 0, 340S .56, 420G .56, 600S 0", tx: "0L 0, 3L -.1, 150O -.33, 180G -.33, 340S -1.45, 420G -1.45, 600S -.3, 740G -.1, 854L -.1, 859L 0", sx: "150O 1.06, 180G 1.06, 340S 1, 420G 1, 600S 1.05, 740G 1" },
    // Khuyết nới theo lúc miệng há, để nền không thò khỏi đầu nét.
    khuyet: { o: "12.25 9", s: "150O 1.1, 220G 1.1, 330G 1, 560G 1, 665G 1.05, 800G 1" },
    ...mieng({ hop: { tx: "220G 0, 410S .25, 455G .25, 665G 0" }, tren: "150O 2.5, 220G 2.5, 410S -11, 455G -11, 665G 1.2, 800G 0", netTren: RUT, netDuoi: RUT }),
  }, { tron: true }),
  ve: loa({ dau: 6, khuyet: TRON, phu: (c) => net("tru", TRU, c) }),
};
