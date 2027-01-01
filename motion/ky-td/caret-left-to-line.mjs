import goc, { giat } from "../ky/caret-left-to-line.mjs";
export default {
  y: "Tua lùi: tam giác lùi xa lấy đà, giật về bên trái một nấc dài rồi khựng, giật nấc nữa thì mũi đập mạnh vào vạch, thân dồn bẹp, vạch võng sâu rồi hất trả",
  spec: giat(1000, {
    tx: "165S 5.4, 190L 5.4, 290S 1.8, 355L 1.8, 447F -1.22, 493L -1.22, 610S -4.9, 625L -4.9, 780S 1.5, 965G 0",
    sau: "190L 0, 245S -2, 310S 1.3, 365S 0, 408S -2, 447S 0, 508O 2, 605L 2, 735S -.7, 850G 0",
    xoe: "245L 0, 310S .5, 365S 0, 447L 0, 508O .7, 605L .7, 735S -.2, 850G 0",
    vong: "493L 0, 610S 3.6, 650L 3.6, 780S -1.9, 895S .5, 980G 0", quang: [189, 851],
  }),
  ve: goc.ve,
};
