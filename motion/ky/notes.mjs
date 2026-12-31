import { spec, net, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const TO = "M19 6.3333H5C3.5272 6.3333 2.3333 7.5272 2.3333 9V18.3333C2.3333 19.8061 3.5272 21 5 21H19C20.4728 21 21.6667 19.8061 21.6667 18.3333V9C21.6667 7.5272 20.4728 6.3333 19 6.3333Z";
const DAC = "M19 5.3333H5c-2.0227 0-3.6667 1.644-3.6667 3.6667v9.3333c0 2.0227 1.644 3.6667 3.6667 3.6667H19c2.0227 0 3.6667-1.644 3.6667-3.6667V9c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
const SAU = "M19 2.3333H5", CHU = [["c1", "M6.6667 11.6667H17.3333"], ["c2", "M6.6667 15.6667H12.3333"]], chu = (f) => CHU.map(([n, d]) => f(n, d)).join("");
/** Hai dòng chữ đi trễ trong tờ trước. */
export const treChu = (k = 1) => Object.fromEntries(CHU.map(([n], i) => { const e = i * 15; return [n, { o: "6.6667 12", up: "truoc", ty: `${150 + e}O ${0.5 * k}, ${330 + e}O ${-0.9 * k}, ${440 + e}G 0, ${590 + e}F 0, ${660 + e}O ${0.8 * k}, ${780 + e}G ${-0.4 * k}, 930G 0` }]; }));
export default {
  y: "Tờ sau nhô lên cao, tờ trước tụt xuống mặt bàn, rồi tờ sau rơi sập xuống, cả xấp được gõ một cái cho bằng mép",
  spec: spec(960, {
    sau: { o: "12 2.3333", ty: "140O .7, 350O -1, 430L -1, 580F 2.55, 615O 2.45, 765G -.75, 920G 0", sx: "140O .92, 350O 1.14, 430L 1.14, 580F .96, 790G 1.02, 920G 1" },
    truoc: { o: "12 22", ty: "140O -.2, 350O 1.85, 580L 1.85, 790G -.7, 920G 0", sy: "140O 1, 580L 1, 640O .93, 790G 1.02, 920G 1" },
    ...treChu(),
  }, { tron: true }),
  ve: {
    outline: net("truoc", TO) + chu((n, d) => net(n, d, 2)) + net("sau", SAU, 2),
    "outline-duo": mang("truoc", TO, 2, 'opacity=".3"') + net("truoc", TO) + chu((n, d) => net(n, d)) + net("sau", SAU),
    fill: khoet(chu((n, d) => netDen(n, d)), mang("truoc", DAC)) + net("sau", SAU, 2),
    "fill-duo": mang("truoc", DAC, 2, 'opacity=".4"') + chu((n, d) => net(n, d)) + net("sau", SAU),
  },
};
