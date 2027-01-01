import goc, { cang } from "../ky/arrows-up-right-down-left.mjs";
// Kéo phía nào thì mũi đối diện bị lôi tuột vào theo, nên cả hình chồm hẳn về phía đó.
export default {
  y: "Tấm vải chùng bị giật vòng quanh: lên, sang phải, xuống, sang trái, cú nào cả hình cũng chồm theo và bị vặn thêm một chút như vắt khăn, tới lúc bốn mũi văng xa căng hết cỡ thì buông ra, xoay phắt trở lại",
  spec: cang(1080, {
    tren: { mui: "150S -1, 175L -1, 320S 5, 430L 5, 570S 2, 640L 2, 730S 4.6, 765L 4.6, 930S -.5, 1040G 0", xoe: "150S -13, 175L -13, 320S -14, 430G 0, 765L 0, 930S 7, 1040G 0" },
    phai: { mui: "150S -1, 300L -1, 445S 5, 555L 5, 690S 3, 765S 4.6, 935S -.5, 1045G 0", xoe: "150S -13, 300L -13, 445S -14, 555G 0, 765L 0, 935S 7, 1045G 0" },
    duoi: { mui: "150S -.5, 190L -.5, 335S -2.2, 425L -2.2, 570S 5, 775L 4.6, 940S -.5, 1050G 0", xoe: "150S -13, 425L -13, 570S -14, 680G 0, 775L 0, 940S 7, 1050G 0" },
    trai: { mui: "150S -.5, 315L -.5, 460S -2.2, 550L -2.2, 700S 5, 780L 4.6, 945S -.5, 1055G 0", xoe: "150S -13, 550L -13, 700S -14, 780G 0, 945S 7, 1055G 0" },
  }, { x: "150S -.5, 315L -.5, 460S 2.8, 565L 2.8, 715S -.6, 800G 0, 1055L 0", xoay: "150S -6, 175L -6, 320S 2, 445S 10, 570S 19, 715S 27, 770L 27, 940S -5, 1055G 0", y: "150S .5, 190L .5, 335S -2.8, 440L -2.8, 585S 1.6, 720S 0, 1055L 0" }),
  ve: goc.ve,
};
