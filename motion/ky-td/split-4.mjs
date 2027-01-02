import { thuLoi } from "../ky/split-4.mjs";
export default {
  y: "Thử lối trái: cây ngả theo, hai chấm húc mũi tên đứt một cái ướm thử rồi húc mạnh làm nó văng xoay ra ngoài góc, nó rơi đập về dội hai chấm tông vào thân, nhánh phải phóng vọt ra khỏi khung kéo cả gốc cây bật khỏi đất rồi rơi về",
  ...thuLoi(1100, {
    than: { x: "9S -1.8, 13S -1, 20S -2.6, 25L -2.6, 32F -1, 39O 1.9, 43L 1.9, 55S -.4, 63S 0", y: "9S .6, 13S .3, 20S 1, 25L 1, 32S 1.8, 39O -1.2, 43L -1.2, 53F .5, 62S 0", vp: "9S -2, 13S -1.6, 20S -3.4, 32L -3.5, 39O 5.3, 43L 5.3, 55S -.5, 63S 0", gp: "9S -6, 13S -4, 20S -9, 32L -9, 39O -1, 43L -1, 55S 0", goc: "32L 0, 40O -3.2, 43L -3.2, 52F 0" },
    c1: { ra: "2L 0, 7F 1.2, 10O 2.8, 14S .6, 17F 1.7, 22O 3.9, 24L 3.9, 32F .1, 36O .3, 48S 0" },
    c2: { ra: "3L 0, 8F 1, 11O 2.4, 15S .5, 18F 1.6, 22O 3.9, 24L 3.9, 32F .9, 36O 1.2, 48S 0" },
    dau: { ra: "6L 0, 10O 2, 14S .4, 17L .8, 23O 5.7, 25L 5.7, 32F -.3, 38L -.3, 50S .2, 60S 0", r: "17L 0, 23O -18, 25L -18, 32F 0" },
  }, { sai: 0.5, tho: 0.85 }),
};
