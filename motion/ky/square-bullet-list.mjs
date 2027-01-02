import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { hienDong, yenNghi } from "./arrow-trend-down.mjs";
import { netDen } from "./file.mjs";
import { oBo } from "./grid-empty-obj-bottom-left.mjs";
// ===== Thuyền ba mái chèo: ô là thuyền (mũi hướng lên), mỗi dòng là một mái chèo quay quanh chấm của nó, ba mái gần song song nên không chạm nhau. =====
const CHAM = [8, 12, 16], DONG = [8.3333, 12, 15.6667];
/** cheo: góc ba mái (dương là đầu mái quạt xuống), một dãy mốc chung hay ba dãy riêng [trên, giữa, dưới]; mái trên cụp xuống quá mái dưới 5 độ là chạm nhau; tre: mỗi mái muộn hơn mái trên mấy khung; rut: mái rút về phía chấm (theo chiều dài mái); root: kênh cả thuyền. Mốc đếm bằng khung 60 Hz. */
export const baCheo = (dur, { cheo, rut, tre = 1, ...root }) => {
  const ba = [cheo, rut].map((m) => (Array.isArray(m) ? m : [m, m, m])), muon = (m, k) => k60(k ? `${k}L 0, ` + m.replace(/([\d.]+)(?=[OGFPSL] )/g, (x) => +x + k) : m);
  return spec(dur, {
    root: Object.fromEntries(Object.entries(root).map(([k, m]) => [k, k === "o" ? m : k60(m)])), vo: { o: "12 12" }, yen: yenNghi(dur), dac: { o: "12 12", op: hienDong(dur) },
    ...Object.fromEntries(CHAM.flatMap((y, i) => [[`h${i}`, { o: `8 ${y}`, r: muon(ba[0][i], i * tre) }], [`m${i}`, { o: `8 ${y}`, up: `h${i}`, tx: muon(ba[1][i], i * tre) }]])),
  }, { tron: true });
};
const cham = (y) => `M6.6667 ${y}a1.3333 1.3333 0 1 0 2.6667 0a1.3333 1.3333 0 1 0 -2.6667 0Z`, mai = (y) => `M11.6667 ${y}H16.3333`;
const HANG = (c) => CHAM.map((y, i) => net(`m${i}`, mai(DONG[i]), c) + mang(`h${i}`, cham(y), c)).join(""), LO = CHAM.map((y, i) => netDen(`m${i}`, mai(DONG[i])) + den(`h${i}`, cham(y))).join("");
const O = oBo([3.6667, 3.6667, 20.3333, 20.3333], 2.6667), DAC = oBo([2.6667, 2.6667, 21.3333, 21.3333], 3.6667);
// Bản Fill lúc nghỉ là đường gốc, lúc động là ô khoét lỗ bằng mặt nạ.
const GOC = "m17.6667 2.6667H6.3333c-2.0227 0-3.6667 1.6439-3.6667 3.6667v11.3333c0 2.0228 1.644 3.6667 3.6667 3.6667h11.3333c2.0227 0 3.6667-1.6439 3.6667-3.6667V6.3333c0-2.0228-1.644-3.6667-3.6667-3.6667Zm-9.6667 14.6667c-.7364 0-1.3333-.5971-1.3333-1.3333s.5969-1.3333 1.3333-1.3333 1.3333.5971 1.3333 1.3333-.5969 1.3333-1.3333 1.3333Zm0-4c-.7364 0-1.3333-.5971-1.3333-1.3333s.5969-1.3333 1.3333-1.3333 1.3333.5971 1.3333 1.3333-.5969 1.3333-1.3333 1.3333Zm0-4c-.7364 0-1.3333-.5971-1.3333-1.3333s.5969-1.3333 1.3333-1.3333 1.3333.5971 1.3333 1.3333-.5969 1.3333-1.3333 1.3333Zm8.3333 7.3333h-4.6667c-.5521 0-1-.4479-1-1s.4479-1 1-1h4.6667c.5521 0 1 .4479 1 1s-.4479 1-1 1Zm0-3.6667h-4.6667c-.5521 0-1-.4479-1-1s.4479-1 1-1h4.6667c.5521 0 1 .4479 1 1s-.4479 1-1 1Zm0-3.6667h-4.6667c-.5521 0-1-.4479-1-1s.4479-1 1-1h4.6667c.5521 0 1 .4479 1 1s-.4479 1-1 1Z";
export const VE = {
  outline: net("vo", O) + HANG(2), "outline-duo": mang("vo", O, 2, 'opacity=".3"') + net("vo", O) + HANG(1),
  fill: mang("yen", GOC) + khoet(LO, mang("dac", DAC, 1, AN)), "fill-duo": mang("vo", DAC, 2, 'opacity=".4"') + HANG(1),
};
export default {
  y: "Chèo thuyền: ba dòng là ba mái chèo quay quanh ba chấm, cùng với lên phía trước rồi quạt mạnh xuống, thuyền vọt lên một quãng, mái với lên lần nữa thì thuyền trôi chững lại, quạt nhát thứ hai rồi dạt về bến",
  spec: baCheo(1000, {
    o: "12 12", tre: 0, cheo: [[12, 20], [16, 16], [20, 12]].map(([l, x]) => `7S ${-l}, 9L ${-l}, 17S ${x}, 19L ${x}, 27S ${-l}, 29L ${-l}, 37S ${x}, 40L ${x}, 52S 0`), rut: "7S -.33, 40L -.33, 52S 0",
    ty: "9S 1.2, 11L 1.2, 20S -1.3, 29S -.3, 31L -.3, 40S -2.1, 43L -2.1, 56S 0", r: "9L 0, 18S -3, 28S 0, 38S -3, 52S 0",
  }),
  ve: VE,
};
