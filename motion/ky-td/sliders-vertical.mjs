import { haiLan, veHaiLan } from "../ky/sliders-vertical.mjs";
export default {
  y: "Hai đầu ròng rọc: núm trái nặng tụt phịch xuống đáy, thanh phải bị sợi dây vô hình nhấc bổng lên khỏi chỗ, lơ lửng một nhịp rồi rơi nặng xuống, tới lượt nó kéo thanh trái vọt lên, rồi hai thanh thả về ngang nhau",
  spec: haiLan(1000, {
    a: { ty: "6S -.8, 15S 1.3, 23L 1.3, 34S -4.5, 36L -4.5, 47S .5, 56S 0", r: "21L 0, 34S 4, 47S -1.5, 56S 0" }, b: { ty: "6S .5, 8L .5, 20S -4.6, 22L -4.6, 32S 1.3, 38L 1.3, 48S -.4, 56S 0", r: "8L 0, 20S -4, 32S 2, 46S 0" },
    t: "6S -1.4, 15S 6.8, 23L 6.8, 35S -1.5, 47S .8, 56S 0", u: "6S .8, 8L .8, 21S -6.8, 32S 1.5, 38L 1.5, 48S -.5, 56S 0",
  }),
  ve: veHaiLan,
};
