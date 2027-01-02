import { spec, mang, mo } from "./_dung.mjs";
import { dVong, giao, sauLop, vong } from "./clone.mjs";
// Phần giao tính bằng hai mặt nạ là chính hai vòng đang động, nên khít ở mọi khung hình, không phải một mảng rời.
const A = vong("a", 9.3333, 9.3333, 7), B = vong("b", 14.6667, 14.6667, 7), HAT = (e, c) => giao(A, B, e, mang("nen", "M-12-12h48v48h-48z", c), "g");
const nguoc = (s) => s.replace(/ (-?)([\d.]+)(?=,|$)/g, (_, a, b) => (+b === 0 ? " 0" : a ? ` ${b}` : ` -${b}`));
/** u: mỗi vòng ra xa nhau dọc đường chéo; v: lệch ngang đường chéo (hai vòng vòng qua nhau). */
export const keo = (dur, u, v) => spec(dur, { a: { o: "9.3333 9.3333", tx: nguoc(u), ty: nguoc(u), ...(v ? { tx2: v, ty2: nguoc(v) } : {}) }, b: { o: "14.6667 14.6667", tx: u, ty: u, ...(v ? { tx2: nguoc(v), ty2: v } : {}) } });
export default {
  y: "Ảo thuật hai vòng: kéo ra hai lần đều mắc nhau, phần giao hẹp lại thành hạt thóc, rồi hai vòng bật vào nhau gần trùng khít và trở về",
  spec: keo(900, "80O -.5, 220O 1.05, 310G .2, 430O 1.12, 455L 1.12, 590F -1.7, 625L -1.7, 770G .3, 880G 0"),
  ve: {
    outline: A.net(2) + B.net(1),
    "outline-duo": mo(0.3, HAT(0, 2)) + A.net(1) + B.net(1),
    fill: HAT(0, 1) + A.net(1) + B.net(1),
    "fill-duo": mo(0.4, HAT(1, 2)) + sauLop([B], 1, mang("a", dVong(9.3333, 9.3333, 7)(1)), "a") + sauLop([A], 1, mang("b", dVong(14.6667, 14.6667, 7)(1)), "b"),
  },
};
