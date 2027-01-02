import { phaoHoa } from "../ky/split-three-ways.mjs";
export default {
  y: "Pháo hoa: cả ba mũi tên thụp xuống, mũi giữa rời hẳn mặt đất phóng ra khỏi khung, nổ trên cao thì hai mũi bên toé vọt lên theo, xoè rộng rồi lượn vòng cung rơi xuống hai phía như tàn pháo, mũi giữa rơi sau cùng, cả ba nhún rồi đứng yên",
  ...phaoHoa(1150, {
    giua: { mui: "10S -4, 13L -4, 21O 4.7, 37L 4.5, 50F -1, 52L -1, 60S .3, 67S 0", duoi: "13L 0, 22O 7, 36L 7, 49F 0", cup: "10S -4, 13L -4, 18S 7, 25S 0, 50L 0, 52O -6, 60S 0" },
    ben: { len: "10S -3, 19L -3, 29O 5.2, 33L 5.2, 46S 0, 50S -1.2, 52L -1.2, 62S 0", duoi: "10S -2.7, 19L -2.7, 30O 4.2, 33L 4.2, 46S 0, 50S -.9, 52L -.9, 62S 0", ra: "19L 0, 29O 4, 33L 4.2, 50S 0", nga: "10S -4, 19L -4, 29O 28, 39S 34, 50S 0" },
  }, { sai: 0.5, yen: 0.14, tho: 0.68 }),
};
