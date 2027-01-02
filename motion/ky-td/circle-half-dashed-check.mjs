import { taiXong, VE } from "../ky/circle-half-dashed-check.mjs";
export default {
  y: "Tải xong nhảy cẫng: đầu cung vụt chạy một mạch nuốt hết bốn vạch, vòng vừa khép kín thì cả vòng lẫn dấu tích nhảy vọt lên nghiêng mình ăn mừng, rơi phịch xuống thì cung bật rút về, nhả tới vạch nào vạch đó văng ra ngoài rồi bị hút về chỗ",
  spec: taiXong(1100, {
    di: "6S -16, 7L -16, 24S 202.8, 39L 202.8, 52S -5, 62S 0",
    vang: [1.4, 1.9, 1.9, 1.4],
    vong: { s: "22L 1, 24S .98, 29S 1.07, 38L 1.03, 42S .97, 50S 1.01, 58S 1" },
    tich: { ty: "21S 1, 25L 1, 31O -1.8, 35L -1.8, 42F .7, 51S -.2, 60S 0", sy: "21S .84, 25L .84, 31O 1.03, 42F .9, 51S 1.02, 60S 1", r: "21S -4, 25L -4, 31O 0, 35L 0, 43S -3, 53S 0" },
    root: { ty: "21S .8, 24L .8, 32O -3.9, 34L -3.9, 41F .9, 50S -.3, 60S 0", r: "21S -5, 24L -5, 33S 8, 35L 8, 42S -3, 52S 0" },
  }),
  ve: VE,
};
