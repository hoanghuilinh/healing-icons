import { spec } from "./_td.mjs";
import goc, { donBat } from "../ky/connected-dots.mjs";
const DUR = 960;
export default {
  y: "Ba chấm bị ba dây rút dồn sát vào nút, rồi nút bật nhả lần lượt chấm trên, chấm phải, chấm trái văng xa hẳn ra ngoài làm dây căng dài, nút giật ngược mạnh mỗi lần nhả, dây kéo chấm về chỗ",
  spec: spec(DUR, donBat(DUR, { vao: 2.6, ra: 4.9, T: [250, 335, 420], het: 910, nut: 1.2 }), { tron: true }),
  ve: goc.ve,
};
