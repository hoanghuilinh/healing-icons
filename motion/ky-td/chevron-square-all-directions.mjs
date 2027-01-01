import goc, { cam } from "../ky/chevron-square-all-directions.mjs";
export default {
  y: "Tâm vuông là bánh cam quay hai nấc thành nửa vòng: nấc đầu góc gạt bốn dấu nhích ra, dấu sập lại vào lòng, nấc sau gạt mạnh hất từng dấu văng khỏi khung theo chiều quay",
  spec: cam(1060, "130S -24, 155L -24, 590S 192, 790S 177, 950G 180", {
    tien: "120L 0, 245S -1, 355S .9, 445S -1, 590S 4.7, 640L 4.7, 840S -.5, 980G 0",
    m: "120L 0, 245S -5, 355S 8, 445S -4, 590S 16, 640L 16, 840S -6, 980G 0",
    gat: "120L 0, 245S 0, 355S .8, 445S 0, 590S 2.6, 640L 2.6, 840S -.3, 980G 0",
    lac: "120L 0, 245S 0, 355S 4, 445S 0, 590S 8, 640L 8, 840S -2, 980G 0",
  }, 26, 780),
  ve: goc.ve,
};
