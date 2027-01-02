import { spec } from "./_td.mjs";
import goc, { luoi } from "../ky/clone-xmark-2.mjs";
export default {
  y: "Cái kéo: hai lưỡi há rộng, tờ trước chồm hẳn lên cắt phập hai nhát, tờ sau đứt dần rồi rơi chúi xuống bên trái, kéo nhả lưỡi bật lùi, tờ sau được giật ngược lên về chỗ",
  spec: spec(1000, {
    ...luoi("120O -20, 220F 29, 250L 29, 370G -18, 470F 30, 510L 30, 650O -14, 840G 0"),
    truoc: { o: "14.3333 21", tx: "120O 1.6, 220F -1.4, 370G 1.2, 470F -1.2, 510L -1.2, 660O 2.2, 860G 0", ty: "120O 1.2, 220F -1.2, 370G .8, 470F -.6, 510L -.6, 660O 1, 860G 0", r: "120O 7, 220F -7, 370G 6, 470F -11, 510L -11, 660O 6, 860G 0" },
    sau: { o: "7.6667 16.3333", ty: "205L 0, 310F 1.2, 455L 1.2, 600F 7.6, 650L 7.6, 820G -1, 950G 0", tx: "205L 0, 310F -.8, 455L -.8, 600F -.8, 650L -.8, 820G 0", r: "205L 0, 310F -8, 455L -8, 600F -22, 650L -22, 820G 3, 950G 0" },
  }),
  ve: goc.ve,
};
