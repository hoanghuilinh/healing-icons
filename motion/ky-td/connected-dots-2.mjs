import { spec } from "./_td.mjs";
import goc, { duoiNhau } from "../ky/connected-dots-2.mjs";
const DUR = 1000;
export default {
  y: "Chấm đỉnh lùi sâu lấy đà rồi lao đi trước, hai chấm kia đuổi theo, càng chạy càng văng rộng làm ba dây căng dài, chạy hai phần ba vòng thì dây kéo cả ba thu lại vào chỗ",
  spec: spec(DUR, duoiNhau(DUR, {
    chay: "150S -.09, 170L -.09, 560S 1.035, 720G .99, 840G 1", tre: 30, buoc: 2,
    rong: "150S .92, 190L .92, 400S 1.22, 450L 1.22, 690S .96, 850G 1", nang: "150S .3, 400S -.1, 700S 0",
  }).bp, { tron: true }),
  ve: goc.ve,
};
