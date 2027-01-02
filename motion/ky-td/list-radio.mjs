import { nhayVong, roi } from "../ky/list-radio.mjs";
const { spec, ve } = nhayVong(1100, { nac: 6,
  nhan: `145S -1.5, 180L -1.5, ${roi(180, -1.5, 365, 10.8)}, 445O 16, 485L 16, 690G -.9, 765O -5.5, 795L -5.5, 940S .2, 1040S 0`, nhan2: `145S 0, 180L 0, ${roi(180, 0, 365, 10.8)}, 445O 15.6, 485L 15.6, 690G -.5, 765O -5, 795L -5, 940S 0`,
  di: "145S -.8, 180L -.8, 300O -2.2, 480S 0, 685L 0, 765O -4.8, 795L -4.8, 945S .4, 1050S 0", den: "363L 0, 445O 5.2, 485L 5.2, 715S -.9, 850S .25, 980S 0",
  mieng: ["70L 0, 185S 58, 570L 58, 785S 0", "120L 0, 260S 58, 620L 58, 800S 0"],
  co: ["180L 1, 270S 1.2, 640L 1.2, 780S 1", "50L 1, 180S .4, 700L .4, 820G 1.03, 930S 1"],
  dong: ["685L 0, 770O -3, 920S .5, 1040S 0", "363L 0, 460O 3.4, 495L 3.4, 720S -.8, 855S .25, 990S 0"],
});
export default {
  y: "Điểm chọn nhảy vòng: nhân nhún lên đội vòng của nó, hai vòng há miệng về phía nhau, nhân rơi tọt sang vòng kia làm vòng ấy lún hẳn khỏi khung, rồi bị tung ngược về đội vòng cũ bổng lên, hai miệng khép lại; ở hai bản Fill vòng dưới đang đầy nên nhân nhảy lên vòng trên rồi về",
  spec, ve,
};
