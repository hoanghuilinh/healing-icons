import { chaoDia, VE } from "../ky/speedometer-2.mjs";
export default {
  y: "Đồng xu dựng cạnh: mặt đồng hồ bật dựng đứng lên mép trái, kim vểnh thẳng lên trời, chênh vênh một nhịp rồi đổ ập xuống, xoay lảo đảo một vòng rộng ngược chiều làm kim văng quay ngược theo, rồi nằm phẳng",
  spec: chaoDia(1000, {
    trung: "13L 0, 42S -360", bep: "9S .5, 13L .5, 20S .27, 30L .27, 46S 0, 51S .05, 57S 0", lech: "9S 7.2, 13L 7.2, 20S 4.6, 29L 4.6, 46S 0, 51S -.5, 57S 0",
    len: "9S -4.6, 13L -4.6, 21F 0", kim: "10S 46, 13L 46, 45S -372, 53S -356, 59S -360",
  }),
  ve: VE,
};
