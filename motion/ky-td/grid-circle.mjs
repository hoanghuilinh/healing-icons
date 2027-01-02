import { bongBong, run } from "../ky/grid-circle.mjs";
const T = 29, roi = (tre, cao, x) => ({ ty2: `${T}L 0, ${T + 4}O ${cao}, ${T + 7 + tre}L ${cao}, ${T + 19 + tre}S .35, ${T + 26 + tre}S 0`, tx2: `${T}L 0, ${T + 8 + tre}S ${x}, ${T + 17 + tre}S ${-0.3 * x}, ${T + 25 + tre}S 0` });
export default {
  y: "Chùm bong bóng bay: bốn bóng dính chụm vào nhau dẹt cạnh, cả chùm bồng lên khỏi nóc chao nghiêng sang trái rồi sang phải, lên tới đỉnh thì bật rời, từng bóng lượn lờ rơi về chỗ mình lúc trước lúc sau, méo nhẹ rồi tròn lại",
  ...bongBong(1000, {
    gan: `5S -.4, 14S 2.05, 18S 1.9, ${T}S 2.05, ${T + 1}L 1.5, ${T + 5}O -.6, ${T + 9}L -.6, ${T + 18}S .1, ${T + 26}S 0`,
    rieng: { a: { ...run(T, 1, 0.09), ...roi(0, -0.5, 1) }, b: { ...run(T, -1, 0.09), ...roi(3, -0.5, 1.1) }, c: { ...run(T, -1, 0.09), ...roi(3, -0.3, 0.9) }, d: { ...run(T, 1, 0.09), ...roi(1, 0, 1) } },
    root: { o: "12 12", ty: `5S .5, 7L .5, 26S -4.2, ${T}L -4.2, ${T + 19}S 0`, tx: `7L 0, 17S -2, 27S 1.8, ${T + 14}S 0`, r: `7L 0, 17S -15, 27S 13, ${T + 14}S 0` },
  }),
};
