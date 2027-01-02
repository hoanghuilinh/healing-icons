import { bangCuon, VE } from "../ky/sort-vertical.mjs";
export default {
  y: "Máy đánh bạc: mũi tên hai đầu rướn cao quá nóc rồi giật phăng xuống, băng quay tít một mạch, ba dòng lần lượt trôi khỏi đáy chui lên đầu đủ trọn một vòng, khựng lại đúng thứ tự cũ, mũi tên bật ngược lên rồi đứng yên",
  spec: bangCuon(1100, {
    cuon: "8S -.35, 10L -.35, 42.5G 3.18, 50S 2.95, 57S 3",
    ngan: ["8L 0, 20S .1, 34L .1, 46S 0", "8L 0, 20S .3, 34L .3, 46S 0", "8L 0, 20S .5, 34L .5, 46S 0"],
    tren: "8S -5.2, 10L -5.2, 21S 7, 26S 6, 33L 6, 45S -3, 48L -3, 60S 0", duoi: "8S -3.6, 10L -3.6, 19O 5.7, 32L 5.7, 44S -3.4, 47L -3.4, 59S 0",
  }),
  ve: VE,
};
