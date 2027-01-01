import goc, { huc } from "../ky/caret-minimize-diagonal.mjs";
export default {
  y: "Như hai con dê: lùi ngắn húc thử một cái rồi cùng dội ra, lùi thật xa cúi đầu lao vào húc lần nữa, con trên thắng hất con dưới văng bật ngửa, con dưới lảo đảo quay về",
  spec: huc(1080,
    { tien: "110S -1.6, 205S 1, 330S -5, 360L -5, 480S 1, 505S 1.45, 600S 3.9, 625L 3.9, 890S -.4, 1035G 0", r: "110L 0, 205L 0, 330S 11, 360L 11, 480S 0, 600L 0, 690S -5, 890G 0" },
    { tien: "110S -1.6, 205S 1, 330S -5, 360L -5, 480S 1, 505S 1.45, 600S -1.05, 730S -6.2, 752L -6.2, 930S .6, 1050G 0", r: "110L 0, 205L 0, 330S 11, 360L 11, 480S 0, 597L 0, 730S 13, 750L 13, 940S -4, 1050G 0" },
    "480L 0, 505S .5, 597L .5, 680S 0", [479, 681]),
  ve: goc.ve,
};
