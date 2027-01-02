import { chinO } from "../ky/grid-3.mjs";
// Chỉ bốn ô giữa cạnh (b trên, d trái, f phải, h dưới) thò ra; bốn ô góc đứng yên giữ hình lưới.
// moc của một ô: [khung hình + đường cong, cạnh ngoài, cạnh trong, bè ngang], ngoài và trong tính theo chiều thò ra (h: 1 phải, xuống; -1 trái, lên).
const o = (truc, h, moc) => {
  const [k0, k1] = h > 0 ? [`${truc}1`, `${truc}0`] : [`${truc}0`, `${truc}1`], v = truc === "x" ? "y" : "x", ra = (i, d) => moc.map((m) => `${m[0]} ${+(m[i] * d).toFixed(3)}`).join(", ");
  return { [k0]: ra(1, h), [k1]: ra(2, h), [`${v}0`]: ra(3, -1), [`${v}1`]: ra(3, 1) };
};
const LANG = [["48S", -0.3, -0.3, 0], ["55S", 0, 0, 0]];
export default {
  y: "Đập đầu này thò đầu kia: ô bên trái vươn cổ ra ngoài, bị gõ thụt vào đẩy cả hàng làm ô bên phải vọt ra, gõ bên phải thì ô trên thò lên khỏi nóc, gõ ô trên thì ô dưới thò xuống rồi ngượng nghịu rút về",
  ...chinO(1000, {
    d: { ...o("x", -1, [["7S", 5.4, 2.3, 0], ["9L", 5.4, 2.3, 0], ["12F", -1.9, -0.9, 0.5], ["15L", -1.9, -0.9, 0.5], ["20S", 0.5, 0.5, 0], ["26S", 0, 0, 0]]), tx: "19L 0, 22F -.7, 25L -.7, 31S 0" },
    f: o("x", 1, [["10L", 0, 0, 0], ["16O", 5.4, 2.3, 0], ["19L", 5.4, 2.3, 0], ["22F", -1.9, -0.9, 0.5], ["25L", -1.9, -0.9, 0.5], ["30S", 0.5, 0.5, 0], ["36S", 0, 0, 0]]),
    b: o("y", -1, [["22L", 0, 0, 0], ["27O", 5.4, 2.3, 0], ["29L", 5.4, 2.3, 0], ["32F", -1.9, -0.9, 0.5], ["35L", -1.9, -0.9, 0.5], ["40S", 0.5, 0.5, 0], ["46S", 0, 0, 0]]),
    h: o("y", 1, [["30L", 0, 0, 0], ["36O", 5.2, 2.3, 0], ["40L", 5.2, 2.3, 0], ...LANG]),
    e: { tx: "9L 0, 12F 1, 15L 1, 19L .9, 22F -1, 25L -1, 31S 0", ty: "29L 0, 32F 1, 37L 1, 46S -.2, 54S 0" },
    root: { o: "12 12", tx: "150L 0, 200F .7, 250L .7, 316.667L .2, 366.667F -.7, 416.667L -.7, 516.667S 0", ty: "483.333L 0, 533.333F .8, 600L .8, 750S -.2, 883.333S 0", r: "150L 0, 200F 2, 316.667L 1, 366.667F -2, 483.333S 0" },
  }),
};
