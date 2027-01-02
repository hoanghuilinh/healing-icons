import { spec } from "./_td.mjs";
import goc from "../ky/cloud-showers.mjs";
const DUR = 1060;
// Hạt mưa treo ở đầu trên, đi sát mây để không đâm chân mây, phần đuôi trễ lại nên xiên; hạt sau trễ hơn hạt trước 14 ms.
// Hạt giữa dạt thêm lúc xiên để không nối thành một vạch với hạt trái.
const hat = (x, y, t, u) => ({ o: `${x} ${y}`, tx: `150S -1.4, 172L -1.4, 400O ${4 + u}, 480S ${3.9 + u / 2}, 800S -.3, 980S 0`, ty: `172L 0, 340S 2.8, 500S 2.5, 800S -.1, 980S 0`, r: `150S -6, ${172 + t}L -6, ${340 + t}O 28, ${410 + t}S 26, ${600 + t}S -16, 830S 4, 980S 0`, sy: `${172 + t}L 1, ${340 + t}O 1.35, ${600 + t}S 1` });
export default {
  y: "Mây lùi lại rồi lướt vút qua mép phải, ba hạt mưa không theo kịp bị tạt xiên dài lại phía sau, mây phanh gấp làm mưa hất ngược ra trước, rồi mây trôi về, mưa rủ thẳng",
  spec: spec(DUR, {
    may: { o: "12 19.7333", tx: "150S -1.4, 172L -1.4, 400O 4, 480S 3.9, 800S -.3, 980S 0", k: "150S -3, 172L -3, 300S 9, 470S -7, 700S 2, 900S 0", sy: "150S .96, 172L .96, 400S 1" },
    ...Object.fromEntries([["h1", 8.3333, 17.6667, 0], ["h2", 12, 15.6667, .8], ["h3", 15.6667, 17.6667, .3]].map(([n, x, y, u], i) => [n, hat(x, y, 14 * (2 - i), u)])),
  }, { tron: true }),
  ve: goc.ve,
};
