import { spec, net, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { k60 } from "./repeat-2.mjs";
const TICH = "M7.6667 12.3333L10.6667 15.6667L16.3333 8.3333";
const O = "M17.6667 3.6667H6.3333C4.8606 3.6667 3.6667 4.8606 3.6667 6.3333V17.6667C3.6667 19.1395 4.8606 20.3333 6.3333 20.3333H17.6667C19.1395 20.3333 20.3333 19.1395 20.3333 17.6667V6.3333C20.3333 4.8606 19.1395 3.6667 17.6667 3.6667Z";
const DAC = "M17.6667 2.6667H6.3333C4.3106 2.6667 2.6667 4.3107 2.6667 6.3333V17.6667C2.6667 19.6894 4.3107 21.3333 6.3333 21.3333H17.6667C19.6894 21.3333 21.3333 19.6893 21.3333 17.6667V6.3333C21.3333 4.3106 19.6893 2.6667 17.6667 2.6667Z";
const moc = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k === "o" ? m : k60(m)]));
/** hop: cả ô (mang dấu tích); tich: d là phần nét chưa viết (.674 là vừa hết nhát ngắn, tới khuỷu). Mốc viết bằng số khung 60 Hz. */
export const viet = (dur, { hop, tich }) => spec(dur, { hop: moc({ o: "12 12", ...hop }), tich: { ...moc({ o: "10.6667 15.6667", ...tich }), up: "hop" } });
export default {
  y: "Viết hai nhát lên ô: dấu tích rút ngược về đầu nét, nhát ngắn ấn xuống dìm góc dưới trái làm ô chúi, nhát dài quất lên hất cả ô ngửa sang phải, rồi ô ngồi lại",
  spec: viet(900, {
    hop: {
      r: "7S 2, 11L 2, 17O -11, 20L -11, 29O 13, 32L 13, 42S -3.5, 52S 0",
      tx: "11L 0, 17O -1, 20L -1, 29O 1.2, 32L 1.2, 42S -.3, 52S 0",
      ty: "11L 0, 17O 1.2, 20L 1.2, 29O -1.3, 32L -1.3, 42S .3, 52S 0",
    },
    tich: { d: "8S .86, 11L .86, 15F .674, 20L .674, 26F 0", s: "20L 1, 28O 1.14, 32L 1.14, 42S .97, 52S 1" },
  }),
  ve: {
    outline: net("hop", O) + net("tich", TICH, 2), "outline-duo": mang("hop", O, 2, 'opacity=".3"') + net("hop", O) + net("tich", TICH),
    fill: khoet(netDen("tich", TICH), mang("hop", DAC)), "fill-duo": mang("hop", DAC, 2, 'opacity=".4"') + net("tich", TICH),
  },
};
