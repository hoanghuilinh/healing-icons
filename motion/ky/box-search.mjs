import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { hopThang, batNap } from "./box-check.mjs";
const KINH = "M18.6667 21.6667a3 3 0 1 0 0-6a3 3 0 1 0 0 6", CAN = "M20.7867 20.7867L23 23";
// Vành kính của hai bản tô; cán vẽ bằng nét.
const VANH = "M18.6667 14.6667C16.4571 14.6667 14.6667 16.4571 14.6667 18.6667C14.6667 20.8763 16.4571 22.6667 18.6667 22.6667C19.4087 22.6667 20.1033 22.4648 20.6988 22.1129L22.2667 23.68L23.68 22.2667L22.1129 20.6988C22.4648 20.1033 22.6667 19.4087 22.6667 18.6667C22.6667 16.4571 20.8763 14.6667 18.6667 14.6667ZM16.6667 18.6667C16.6667 17.5616 17.5616 16.6667 18.6667 16.6667C19.7717 16.6667 20.6667 17.5616 20.6667 18.6667C20.6667 19.7717 19.7717 20.6667 18.6667 20.6667C17.5616 20.6667 16.6667 19.7717 16.6667 18.6667Z";
const dia = (r) => `M18.6667 ${18.6667 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const DUR = 920, T0 = 130, T1 = 580, [DX, DY] = [-3.8667, -2.6667], L = Math.hypot(DX, DY), RONG = 0.4;
// Kính đi chéo vào lòng thùng qua khoảng trống giữa hai đầu nét, lượn một vòng hẹp rồi ra lại đúng khoảng trống đó, như suitcase-search. Đầu cán chạm 24: lúc động giữ lùi vào.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a * Math.sin(2 * Math.PI * e) - 0.6667 * a * (1 - a), lui = t < DUR - 3 ? Math.min(0.24, 0.08 * t, 0.16 + Math.max(0, (0.08 * (DUR - 3 - t)) / 110)) : 0; return { tx: DX * a - (DY / L) * w - lui, ty: DY * a + (DX / L) * w - lui }; };
const lia = khung(DUR, "18.6667 18.6667", undefined, tam, [3, DUR - 3, DUR - 1]);
delete lia.up;
const nua = (v) => v.replace(/L (-?[\d.]+)/g, (_, x) => `L ${(x / 2).toFixed(4)}`);
const HO = den("quang", dia(5.8933)) + netDen("quang", CAN, 5.8667) + den("giua", dia(5.7067)), NEN = "M6.3333 7H17.6667C19.1395 7 20.3333 8.1939 20.3333 9.6667C20.3333 9.993 20.5373 12.9408 20.0375 12.824C19.5972 12.7211 19.1383 12.6667 18.6667 12.6667C15.3529 12.6667 12.6667 15.3529 12.6667 18.6667C12.6667 19.1633 12.727 19.6459 12.8408 20.1076C12.9339 20.4852 6.9934 20.3411 6.3333 20.3333C4.8606 20.3333 3.6667 19.1395 3.6667 17.6667V9.6667C3.6667 8.1939 4.8606 7 6.3333 7Z";
const VE = hopThang({
  khung: "M20.3333 11.8893V9.6667C20.3333 8.1947 19.14 7 17.6667 7H6.3333C4.86 7 3.6667 8.1947 3.6667 9.6667V17.6667C3.6667 19.1387 4.86 20.3333 6.3333 20.3333H11.8893",
  nen: NEN,
  to: "M12.6667 18.6667c0-3.308 2.692-6 6-6 .9627 0 1.86 .2493 2.6667 .6533v-2.9867c0-2.0227-1.644-3.6667-3.6667-3.6667H6.3333c-2.0227 0-3.6667 1.644-3.6667 3.6667v7.3333c0 2.0227 1.644 3.6667 3.6667 3.6667h6.9867c-.404-.8067-.6533-1.704-.6533-2.6667Z",
  toD: "M6.3333 6C4.3076 6 2.6667 7.6417 2.6667 9.6667V17.6667C2.6667 19.6916 4.3076 21.3333 6.3333 21.3333H13.2902C12.8911 20.53 12.6667 19.6247 12.6667 18.6667C12.6667 15.3525 15.3525 12.6667 18.6667 12.6667C19.6247 12.6667 20.53 12.8911 21.3333 13.2902V9.6667C21.3333 7.6417 19.6924 6 17.6667 6H6.3333Z",
  ho: HO,
}, (c, s) => (/fill/.test(s) ? mang("kinh", VANH, c, 'fill-rule="evenodd"') : net("kinh", KINH, c)) + net("kinh", CAN, c));
const HOP = batNap(248);
export default {
  y: "Kính lúp lia một vòng vào giữa mặt thùng để tìm, thùng lún xuống hé hai cánh nắp ra cho soi, kính lùi về thì nắp sập lại, băng dính vỗ xuống trễ",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -8, 330G 14, 580G 0, 680G -3, 820G 0", s: "130O .88, 280G .85, 460L .85, 580G 1, 680G .95, 820G 1" },
    quang: { o: "18.6667 18.6667", up: "kinh", s: "130L 1, 250G .93, 460L .93, 600G 1" },
    giua: { ...lia, tx: nua(lia.tx), ty: nua(lia.ty) },
    ...HOP,
    // Fill: khe băng dính rút ngắn lên lúc kính ở ngay dưới, để không chạm khoảng hở quanh kính.
    bangt: { ...HOP.bang, sy: "240L 1, 330G .72, 440L .72, 580G 1" },
  }, { tron: true }),
  // Outline Duo: nền đã khoét sẵn quanh chỗ nghỉ của kính, thêm lỗ đi theo kính lúc kính vào lòng thùng.
  ve: { ...VE, "outline-duo": khoet(HO, mang("than", NEN, 2, 'opacity=".3"'), "n") + VE["outline-duo"].replace(mang("than", NEN, 2, 'opacity=".3"'), ""), fill: VE.fill.replaceAll('data-part="bang"', 'data-part="bangt"') },
};
