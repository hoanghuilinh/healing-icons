import { dan } from "../ky/grid-layout-9.mjs";
// Vách và mép trái đi cùng một dãy mốc nên khoang trái giữ nguyên bề rộng, chỉ hai dây bị kéo dài.
const keo = "4S .5, 15S -6.4, 20L -6.4, 25F 1.5, 31S -.5, 38S 0";
export default {
  y: "Ná cao su: khoang trái bị kéo tuột hẳn ra ngoài, hai dây căng dài ngoẵng, giữ một nhịp rồi buông, khoang trái bắn về đánh chát xô cả đàn sang phải, dây trên quật lên rồi dây dưới quật theo trễ một nhịp, rung nhỏ dần",
  ...dan(1000, {
    v: keo, L: keo, a: "24L 0, 28O -2.1, 30L -2.1, 35S 1.6, 40S -1.1, 45S .6, 50S -.3, 55S 0", b: "26L 0, 30O -2.1, 32L -2.1, 38S 1.6, 43S -1.1, 48S .6, 53S -.3, 58S 0",
    root: { tx: "4L 0, 15S .6, 20L .6, 24L .6, 28O 3.2, 31L 3.2, 43S -.3, 52S 0" },
  }),
};
