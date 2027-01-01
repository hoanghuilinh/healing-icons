import { spec } from "./_td.mjs";
import goc, { HAI, moHai } from "../ky/arrows-expand-diagonal-4.mjs";
const DUR = 1150;
export default {
  y: "Mũi tên hai đầu co ngắn, vặn ngược thật sâu quanh tâm, rồi bung ra ngoài khung trong lúc xoay trả, quá đà lắc qua lắc lại mấy nhịp nhỏ dần như kim la bàn tìm hướng, xong thu về đúng chỗ",
  spec: spec(DUR, moHai(DUR, HAI, "183.33S -4.2, 216.67L -4.2, 316.67F 4.4, 366.67O 5, 483.33S 6.2, 583.33L 6.2, 800S -.7, 1000S 0", "183.33S -4.2, 250L -4.2, 350F 4.4, 400O 5, 516.67S 6.2, 616.67L 6.2, 833.33S -.7, 1000S 0",
    { chung: { nghieng: "183.33S -28, 216.67L -28, 333.33F 10, 383.33O 13, 500S -9, 616.67S 6, 733.33S -3.5, 850S 1.2, 960S 0" }, k: 0.35 }), { tron: true }),
  ve: goc.ve,
};
