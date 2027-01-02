import goc, { tach } from "../ky/ungroup.mjs";
export default {
  y: "Hai mảnh khung hút nhau như nam châm, bản tự do: mũi tên húc góc trên phải văng hẳn ra xa và xoay lệch đi, mảnh chữ L bị hút bốc lên đứng kiễng trên đầu phải, đứt lực hút thì đổ sập xuống bật lùi về bên kia, hai mảnh cách xa nhau, rồi góc trên phải xoay ngược bay về lắp lại",
  spec: tach(1000, {
    goc: "150S -.5, 250L -.5, 300L 2.5, 430O 4.5, 630L 4.5, 840G -.3, 940S 0", quay: "250L 0, 300L 3, 430O 10, 630L 10, 840G -2, 940S 0", nga: "150S -1.5, 262L -1.5, 405O 11, 430L 11, 560F -2, 650S .8, 800S 0", hut: "262L 0, 405O .8, 430L .8, 610S -2.4, 665L -2.4, 870S 0",
  }, { mui: "150S -2.4, 185L -2.4, 250F 2.6, 300L 5.8, 400O 6.6, 555L 6.5, 790G -.6, 920S 0", duoi: "150S -1.8, 190L -1.8, 315F 4.4, 425O 6.2, 560L 6.1, 800G -.4, 920S 0", cup: "185L 0, 240S 9, 340O 0" }).spec,
  ve: goc.ve,
};
