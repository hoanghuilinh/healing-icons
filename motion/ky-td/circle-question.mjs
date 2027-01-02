import { nghieng, VE } from "../ky/circle-question.mjs";
const BAY = "7S 1.2, 9L 1.2, 21O -4.2, 23L -4.2, 32F 1.1, 35O 1.2, 44S 0";
export default {
  y: "Nghe tiếng động lạ: cái đầu thụp xuống rồi bật nhổm lên khỏi khung, trên không móc câu ngoái sang trái nghe ngóng, rơi xuống đánh phịch thì đổ ngả thật sâu sang phải, dấu chấm nẩy theo, khựng một nhịp rồi ngẩng về",
  spec: nghieng(1000, {
    h: 90, bay: { ty: BAY },
    moc: { r: "8S 6, 10L 6, 20S -25, 24L -25, 36S 38, 43L 38, 53S -5, 59S 0", tx: "10L 0, 20S -1.2, 24L -1.2, 36S 1.5, 43L 1.5, 53S -.2, 59S 0", ty: "24L 0, 36S .5, 43L .5, 53S 0" },
    cham: { tx: "11L 0, 21S -.6, 25L -.6, 37S .9, 43L .9, 54S -.2, 59S 0", ty: "9L 0, 18S .7, 23L .7, 31S .35, 35O .75, 43L .75, 53S 0" },
    vong: { dat: BAY, doc: "7S -.07, 9L -.07, 14S .05, 22S 0, 31L .04, 35O -.09, 44S .02, 52S 0", ngang: "7S .05, 9L .05, 14S -.04, 22S 0, 31L -.03, 35O .07, 44S -.015, 52S 0" },
  }),
  ve: VE,
};
