import goc, { keoBat } from "../ky/expand.mjs";
export default {
  y: "Bốn người căng bạt vừa giật vừa chạy vòng: tấm bạt chùng vào xoay ngược lấy đà, từng góc giật văng ra theo vòng lôi cả tấm xoắn theo, góc cuối vừa tới thì cả bốn đứng khựng, kéo tấm bạt về thẳng và căng phắt rộng hết cỡ, rồi nới tay",
  spec: keoBat(1020, { dau: 175, buoc: 100, lui: 1.35, giat: 2.9, cang: 5.5, keo: 0.7, het: [820, 975], sau: -0.5, quay: "155S -12, 175L -12, 440S 20, 570O -2, 620L -2, 760S 0" }),
  ve: goc.ve,
};
