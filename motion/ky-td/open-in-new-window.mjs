import { lua } from "../ky/open-in-new-window.mjs";
export default {
  y: "Cửa sổ lùa: mũi tên rút lùi kéo cửa sổ trước trượt khép sát vào khung nền, rồi lao sang húc cạnh phải, đẩy cửa sổ lùa vọt ra quá khung, chân khung nền vươn dài theo làm ray, cạnh trái khép kín sau đuôi mũi tên thành một cửa sổ mới trọn vẹn rời hẳn khung nền đang giật lùi, rồi cửa sổ lùa về cụng khung nền và hé cạnh trái cho đuôi thò ra",
  ...lua(1040, {
    trai: "185S -1.4, 340L -1.4, 475O 5, 560L 5, 785G -1, 940S 0", phai: "185S -1.4, 300L -1.4, 440O 5.3, 560L 5.3, 785G -1, 940S 0", khep: "355L 0, 445O 4, 552L 4, 680G 0",
    nen: "300L 0, 430O -2.8, 560L -2.6, 740S 0, 820O -.8, 960S 0", ray: "305L 0, 455O 6, 560L 6, 780G 0",
  }, {
    mui: "185S -3.6, 230L -3.6, 300F 1.53, 448O 7.85, 520L 7.85, 785G -1, 940S 0", duoi: "185S -1.4, 235L -1.4, 340F 2.2, 465O 8.2, 545L 8.1, 785G -.9, 945S 0", cup: "230L 0, 300F 6, 430O -4, 500L -4, 710G 0",
  }),
};
