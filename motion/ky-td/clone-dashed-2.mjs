import { spec } from "./_td.mjs";
import goc from "../ky/clone-dashed-2.mjs";
export default {
  y: "Mảnh ghép: tờ trước lùi sâu rồi húc tung, ba góc nét đứt bắn hẳn ra ngoài vừa bay vừa lộn trọn vòng trên không, rồi từng góc rơi về lắp cạch vào chỗ, tờ trước bị hích theo từng cú",
  spec: spec(1000, {
    to: { o: "14.3333 14.3333", tx: "135S 2.6, 220F -3.2, 350O 1.4, 520L 1.4, 570O -.4, 590L -.4, 650O 1.2, 820G 0", ty: "135S 2.6, 220F -3.2, 350O 1.4, 520L 1.4, 570O 2.2, 660O .4, 690L .4, 740O 1, 870G 0", r: "135S 4, 220F -8, 350O 0, 520L 0, 570O 4, 650O -4, 800G 0" },
    mb: { o: "14.6667 5", deu: 360, tx: "210L 0, 400O 7, 430L 7, 540F 0, 600O -.6, 740G 0", ty: "210L 0, 400O -3.6, 430L -3.6, 540F 0", r: "210L 0, 540L -360" },
    md: { o: "5 14.6667", deu: 360, ty: "210L 0, 420O 7, 500L 7, 610F 0, 670O -.6, 800G 0", tx: "210L 0, 420O -3.6, 500L -3.6, 610F 0", r: "210L 0, 610L 360" },
    ma: { o: "5 5", deu: 360, tx: "210L 0, 420O -3.8, 570L -3.8, 680F 0, 735O .6, 870G 0", ty: "210L 0, 420O -3.8, 570L -3.8, 680F 0, 735O .6, 870G 0", r: "210L 0, 680L 360" },
  }, { tron: true }),
  ve: goc.ve,
};
