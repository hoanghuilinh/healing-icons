import { spec } from "./_td.mjs";
import goc, { khoaNgam } from "../ky/crosshairs-2-slash.mjs";
const DUR = 960;
const { vach, ...con } = khoaNgam(DUR, { a: 385, b: 482, khoa: [0, 370], co: 0.8, ra: 3, xoay: -24, giat: 1.4, truoc: "40L 1, 210O 1.18, 250G 1.18, " }, "20L 0, 140G -28, 345S 99, 425G 90", [215, 365, 2.7, 0.9]);
const xa = (k) => `90L 0, 230G ${2.4 * k}, 385L ${2.4 * k}, 468F 0`;
export default {
  y: "Vạch bay ra khỏi góc cho vòng ngắm liền lại và phồng to, bốn vạch ngắm xoay một phần tư vòng, cả vòng siết mạnh vào khoá mục tiêu, vạch lao xuống chém phập, nửa dưới văng xoay ra xa rồi khớp về",
  spec: spec(DUR, { ...con, vach: { ...vach, tx2: xa(1), ty2: xa(-1) } }, { tron: true }),
  ve: goc.ve,
};
