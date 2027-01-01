import { phun } from "../ky/u-turn-to-down.mjs";
export default {
  y: "Vòi phun nước: nước tụt xuống lấy hơi rồi phụt vọt qua nóc khung, vòm dâng cao, nước ở chân bị hút cạn lên theo, tràn qua đỉnh bắn xa sang phải rồi đổ ập xuống, mũi khép cánh lao theo, chạm đất toé hai cánh, vòm sụp thấp một nhịp rồi nước đầy lại",
  ...phun(1000, {
    cao: "125S -1.8, 140L -1.8, 295G 5.1, 325L 5.1, 490G -1.1, 700S 0", duoi: "125S -1.7, 140L -1.7, 320G 3.8, 420L 3.8, 700S 0",
    xo: "140L 0, 240S -.9, 370S .6, 500S 0", xa: "260L 0, 440S 2.2, 520L 2.2, 700S 0",
    mui: "125S -1.6, 245L -1.6, 420F 4.8, 460O 5.3, 540L 5.3, 760S -.3, 910S 0", cup: "245L 0, 395S 15, 455O -12, 530L -12, 710S 4, 870S 0",
  }, [0.3, 0.3, 0.6, 0.5, 0.5]),
};
