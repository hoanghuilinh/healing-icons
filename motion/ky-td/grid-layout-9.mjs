import { dan } from "../ky/grid-layout-9.mjs";
// Vách và mép trái đi cùng một dãy mốc nên khoang trái giữ nguyên bề rộng, chỉ hai dây bị kéo dài.
const keo = "4S .5, 15S -6.4, 20L -6.4, 25F 1.5, 31S -.5, 38S 0";
export default {
  y: "Ná cao su: khoang trái bị kéo tuột hẳn ra ngoài, hai dây căng dài ngoẵng, giữ một nhịp rồi buông, khoang trái bắn về đánh chát xô cả đàn sang phải, hai dây quật ngược nhau rồi rung nhỏ dần",
  ...dan(1000, {
    v: keo, L: keo, a: "24L 0, 28O -2.5, 30L -2.5, 35S 1.6, 40S -1.1, 45S .6, 50S -.3, 55S 0", b: "25L 0, 29O 2.5, 33L 2.5, 39S -1.5, 44S 1.1, 49S -.6, 54S .3, 59S 0",
    root: { tx: "4L 0, 15S .6, 20L .6, 24L .6, 28O 3.2, 31L 3.2, 43S -.3, 52S 0" },
  }),
};
