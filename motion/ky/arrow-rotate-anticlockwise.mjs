import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { canh, doi, DIA } from "./arrow-rotate-anticlockwise-check.mjs";
import { cungGoc } from "./arrow-dashed-rotate-anticlockwise.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-door-out.mjs";
// ===== Dùng chung với arrow-rotate-clockwise: cung dài có mũi, mũi và đuôi đi riêng nên cung dài ngắn được =====
// Góc như arrow-dashed-rotate-anticlockwise (0 ở bên phải, tăng theo chiều kim đồng hồ); bản xuôi kim đồng hồ là hình soi gương (h = 1). Khoảng hở lúc nghỉ 56 độ.
export const DUOI = 505.84, MUI = 202.29, DU = 42;
const O = "12 12", so = (n) => +n.toFixed(4), nhan = (m, k, c = 0) => m.replace(/(\d[\d.]*[OGFPSL]?) (-?[\d.]+)/g, (_, a, v) => `${a} ${so(v * k + c)}`), TONG = DUOI + DU - MUI;
/** mui: góc mũi đã đi; dai: cung dài hơn (dương, tới 40) hay ngắn hơn lúc nghỉ, độ; canh: hai cánh mũi ngắn đi; s: cỡ vòng; root: dời cả hình; het: lúc đổi về hình nghỉ. */
export const cungMui = (dur, h, { mui, dai = "1L 0", canh: c = "1L 0", s = "1L 1", root, het }) => {
  const op = doi(het), D = doc("tx", dai, dur), d = `0L ${so(-(DU / TONG) / 1.01)}, ` + nhan(dai, 1 / TONG / 1.01, -(DU / TONG) / 1.01);
  for (let t = 0; t <= dur; t += 10) if (D(t) > DU - 1) throw Error(`cung dài quá lúc ${t} ms`);
  return gon(spec(dur, {
    ...(root ? { root: { o: O, ...root } } : {}), nen: { o: O, s }, yen: { o: O, s, op: op.yen },
    cung: { o: O, s, r: nhan(mui, h), d, op: op.dong }, canh: { o: O, s, r: nhan(mui, h), d: c, op: op.dong },
  }, { tron: true }));
};
/** Bốn style. cung, dau: nét lúc nghỉ; to: [cung fill, mũi fill, cung fill-duo, mũi fill-duo]. */
export const veCung = (h, cung, dau, to) => {
  const V = (c, yen) => yen + net("cung", cungGoc(DUOI + DU, MUI, h), c, AN), M = (yen) => yen + canh(dau, 1), ro = (c) => V(c, net("yen", cung, c)) + M(net("yen", dau));
  return { outline: ro(2), "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + ro(1), fill: V(2, mang("yen", to[0], 2)) + M(mang("yen", to[1])), "fill-duo": mo(0.4, V(2, mang("yen", to[2], 2))) + M(mang("yen", to[3])) };
};
// ===== arrow-rotate-anticlockwise =====
const DUR = 950;
export default {
  y: "Mũi tên vòng trườn như con rắn: thu đuôi cuộn ngắn lại, mũi trườn trước nửa vòng kéo thân dài ra gần khép kín, mũi chững lại thì đuôi mới rút theo bắt kịp, rồi cả thân trườn nốt về chỗ",
  spec: cungMui(DUR, -1, {
    mui: "150S -14, 383.333S 172, 483.333L 238, 666.667S 367, 816.667G 360", dai: "150S -120, 200L -120, 400S 36, 430L 36, 560S -130, 716.667S 8, 840S 0", s: "150S .95, 680L .95, 840G 1", canh: "150S .24, 690L .24, 840O 0", het: 880,
  }),
  ve: veCung(-1, "M4 17.428c1.7387 2.5587 4.6733 4.2387 8 4.2387 5.3387 0 9.6667-4.328 9.6667-9.6667S17.3387 2.3333 12 2.3333c-4.0413 0-7.5027 2.48-8.9467 6", "M2.5067 4.4067L3.0507 8.3333L6.976 7.7907", ["M12 22.6667c-3.5373 0-6.836-1.748-8.8267-4.6773-.3107-.456-.192-1.0787.2653-1.3893.456-.3093 1.0787-.1933 1.3893.2653 1.6173 2.38 4.3 3.8013 7.1733 3.8013 4.7787 0 8.6667-3.888 8.6667-8.6667s-3.888-8.6667-8.6667-8.6667c-3.4467 0-6.5653 2.0413-7.9453 5.2-.2227.5053-.8107.7373-1.3173.516s-.7373-.8107-.516-1.3173C3.92 3.8453 7.7587 1.3333 12 1.3333c5.8813 0 10.6667 4.7853 10.6667 10.6667s-4.7853 10.6667-10.6667 10.6667Z", "M3.0493 9.3333c-.492 0-.92-.3627-.9893-.8627l-.544-3.9267c-.076-.548.3053-1.052.8533-1.128.5467-.08 1.052.3053 1.128.8533l.4067 2.936 2.9347-.4067c.5427-.072 1.052.3067 1.128.8547.076.5467-.3067 1.052-.8547 1.128l-3.9253.5427c-.0467.0053-.092.0093-.1387.0093Z", "M12 22.6667C8.4627 22.6667 5.164 20.9187 3.1733 17.9893 2.8627 17.5333 2.9813 16.9107 3.4387 16.6 3.8947 16.2907 4.5173 16.4067 4.828 16.8653 6.4453 19.2453 9.128 20.6667 12.0013 20.6667 16.78 20.6667 20.668 16.7787 20.668 12 20.668 7.2213 16.78 3.3333 12.0013 3.3333 8.5547 3.3333 5.436 5.3747 4.056 8.5333 3.8333 9.0387 3.2453 9.2707 2.7387 9.0493 2.232 8.828 2.0013 8.2387 2.2227 7.732 3.92 3.8453 7.7587 1.3333 12 1.3333 17.8813 1.3333 22.6667 6.1187 22.6667 12 22.6667 17.8813 17.8813 22.6667 12 22.6667Z", "M3.0493 9.3333C2.5573 9.3333 2.1293 8.9707 2.06 8.4707L1.516 4.544C1.44 3.996 1.8213 3.492 2.3693 3.416 2.916 3.336 3.4213 3.7213 3.4973 4.2693L3.904 7.2053 6.8387 6.7987C7.3813 6.7267 7.8907 7.1053 7.9667 7.6533 8.0427 8.2 7.66 8.7053 7.112 8.7813L3.1867 9.324C3.14 9.3293 3.0947 9.3333 3.048 9.3333H3.0493Z"]),
};
