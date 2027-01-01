import goc, { tach } from "../ky/ungroup.mjs";
export default {
  y: "Hai mảnh khung hút nhau như nam châm, bản tự do: mũi tên húc góc trên phải văng hẳn ra xa và xoay lệch đi, mảnh chữ L bị hút bốc lên đứng kiễng trên đầu phải, đứt lực hút thì đổ sập nẩy một cái, rồi góc trên phải xoay ngược bay về lắp lại",
  spec: tach(1000, {
    goc: "150S -.5, 250L -.5, 300L 2.5, 430O 4.5, 520L 4.5, 750G -.4, 890S 0", quay: "250L 0, 430O 13, 520L 13, 750G -3, 890S 0", nga: "150S -1.5, 262L -1.5, 420O 15, 465L 15, 590F -2.6, 690S 1, 820S 0", hut: "262L 0, 420O .8, 465L .8, 590F 0",
  }, { mui: "150S -2.4, 185L -2.4, 250F 2.6, 300L 6.9, 400O 8.5, 510L 8.5, 740G -.6, 890S 0", duoi: "150S -1.8, 190L -1.8, 315F 4.4, 425O 7, 520L 7, 750G -.4, 890S 0", cup: "185L 0, 240S 9, 340O 0" }).spec,
  ve: goc.ve,
};
