import goc, { danh } from "../ky/follow-obj-up-right.mjs";
const DUR = 1180;
export default {
  y: "Ô vuông rơi xuống như quả bóng, mũi tên luồn dưới tâng nhẹ một cái cho nó nảy lên, chờ nó rơi lại rồi quật hết tay, ô bay vọt ra ngoài góc lộn gần trọn vòng trên không, mũi tên vung quá tay, ô đáp về đúng chỗ",
  spec: danh(DUR, {
    goc: "215S 24, 262L 24, 330O 10, 360L 10, 470S 30, 520L 30, 640S -24, 720L -24, 900G 5, 1060G 0", x: "215S 2.1, 520L 2.1, 650O 2.6, 720L 2.6, 900G 0", y: "215S .4, 262L .4, 330O -.4, 360L -.4, 470S 1.6, 520L 1.6, 650O -3, 720L -3, 900G 0", gian: "215S 0, 520L 0, 630O 2, 860G 0", cup: "215S 4, 262L 4, 340O 0, 470S 6, 520L 6, 640O 0",
  }, { ty: "228F 3.4, 262O 3.7, 372O -1, 385L -1, 486F 4.6, 520O 4.9, 670O -5, 740L -5, 920S .5, 1060G 0", tx: "520L 0, 690O 2.4, 740L 2.4, 920S 0", r: "228L 0, 262S 4, 385L 90, 486L 90, 520S 96, 810L 330, 980O 363, 1080G 360" }),
  ve: goc.ve,
};
