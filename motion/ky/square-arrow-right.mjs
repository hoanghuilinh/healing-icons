import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { tenManh } from "./arrow-down-to-line.mjs";
import { hopVach } from "./square-arrow-down-right.mjs";
export const HINH = { mui: [16.3333, 12], huong: [1, 0], dai: 8.6667, toi: 12, canh: 4.714 };
export const TO = { duo: "M17.04 12.7067 13.7067 16.0401C13.512 16.2348 13.256 16.3333 13 16.3333 12.744 16.3333 12.488 16.2361 12.2933 16.0401 11.9027 15.6495 11.9027 15.016 12.2933 14.6253L13.92 12.9987H7.6667C7.1147 12.9987 6.6667 12.5507 6.6667 11.9987 6.6667 11.4467 7.1147 10.9987 7.6667 10.9987H13.9187L12.292 9.3721C11.9013 8.9814 11.9013 8.3481 12.292 7.9574 12.6827 7.5667 13.316 7.5667 13.7067 7.9574L17.04 11.2907C17.4307 11.6814 17.4307 12.3161 17.04 12.7067Z" };
/** Cả hộp lật nghiêng mà vẫn đứng trên sàn: tâm hộp nâng lên đúng bằng phần góc chúc xuống. r: dãy mốc góc nghiêng; san(g), ngang(g): sàn hạ xuống và hộp dạt ngang bao nhiêu khi nghiêng g độ; nhay: dãy mốc cả hộp nhấc khỏi sàn. */
export const latHop = (dur, r, san, ngang, nhay) => {
  const G = doc("tx", r, dur), N = nhay ? doc("tx", nhay, dur) : () => 0, cao = (g) => { const a = (Math.abs(g) * Math.PI) / 180; return 5.6667 * (Math.cos(a) + Math.sin(a) - 1); }, nut = nutCua(r, nhay);
  return { o: "12 12", r, tx: gonMoc((t) => ngang(G(t)), dur, 0.03, nut), ty: gonMoc((t) => san(G(t)) - cao(G(t)) + N(t), dur, 0.03, nut) };
};
const DUR = 1000;
const LAT = "233.333L 0, 416.667O 19, 500S 14.5, 583.333S 18.5, 700F 0, 766.667O 2.5, 833.333F 0";
const B = hopVach(DUR, {
  cPhai: "233.333L 0, 300O 1.5, 400S .8, 583.333S .8, 700S 0, 733.333O .7, 850S 0", cTrai: "700L 0, 733.333O .7, 850S 0", tren: "700L 0, 733.333O 1.2, 850S -.2, 933.333S 0",
});
export default {
  y: "Mũi tên lùi lại rồi xô mạnh vách phải, cả thùng chúi lên đứng trên góc dưới phải, chênh vênh lắc lư một nhịp như sắp đổ, rồi ngồi phịch lại xuống sàn, nóc lún bẹp và mũi tên nẩy lên",
  spec: spec(DUR, {
    root: latHop(DUR, LAT, (g) => (0.7 * g) / 19, (g) => (0.8 * g) / 19),
    ...B.bp,
    ...tenManh(DUR, HINH, {
      mui: "150S -2, 166.667L -2, 233.333F .6, 300O 2.1, 400S 1.7, 583.333L 1.7, 700S 0", duoi: "150S -1.1, 166.667L -1.1, 233.333F .7, 300O 2.2, 400S 1.7, 583.333L 1.7, 700S 0", y: "700L 0, 733.333O 1, 816.667S -.9, 916.667S 0",
    }),
  }, { tron: true }),
  ve: B.ve(HINH, TO),
};
