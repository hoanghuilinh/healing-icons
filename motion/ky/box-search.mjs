import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { hopThang, batNap } from "./box-check.mjs";
const KINH = "M14 16.25a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 1 0 0 4.5", CAN = "M15.59 15.59L17.25 17.25";
// Vành kính của hai bản tô; cán vẽ bằng nét.
const VANH = "M14 11C12.3428 11 11 12.3428 11 14C11 15.6572 12.3428 17 14 17C14.5565 17 15.0775 16.8486 15.5241 16.5847L16.7 17.76L17.76 16.7L16.5847 15.5241C16.8486 15.0775 17 14.5565 17 14C17 12.3428 15.6572 11 14 11ZM12.5 14C12.5 13.1712 13.1712 12.5 14 12.5C14.8288 12.5 15.5 13.1712 15.5 14C15.5 14.8288 14.8288 15.5 14 15.5C13.1712 15.5 12.5 14.8288 12.5 14Z";
const dia = (r) => `M14 ${14 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const DUR = 920, T0 = 130, T1 = 580, [DX, DY] = [-2.9, -2], L = Math.hypot(DX, DY), RONG = 0.3;
// Kính đi chéo vào lòng thùng qua khoảng trống giữa hai đầu nét, lượn một vòng hẹp rồi ra lại đúng khoảng trống đó, như suitcase-search. Đầu cán chạm 18: lúc động giữ lùi vào.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a * Math.sin(2 * Math.PI * e) - 0.5 * a * (1 - a), lui = t < DUR - 3 ? Math.min(0.18, 0.06 * t, 0.12 + Math.max(0, (0.06 * (DUR - 3 - t)) / 110)) : 0; return { tx: DX * a - (DY / L) * w - lui, ty: DY * a + (DX / L) * w - lui }; };
const lia = khung(DUR, "14 14", undefined, tam, [3, DUR - 3, DUR - 1]);
delete lia.up;
const nua = (v) => v.replace(/L (-?[\d.]+)/g, (_, x) => `L ${(x / 2).toFixed(4)}`);
const HO = den("quang", dia(4.42)) + netDen("quang", CAN, 4.4) + den("giua", dia(4.28)), NEN = "M4.75 5.25H13.25C14.3546 5.25 15.25 6.14543 15.25 7.25C15.25 7.49477 15.403 9.7056 15.0281 9.61799C14.6979 9.54081 14.3537 9.5 14 9.5C11.5147 9.5 9.5 11.5147 9.5 14C9.5 14.3725 9.54526 14.7344 9.6306 15.0807C9.70041 15.3639 5.24507 15.2558 4.75 15.25C3.64543 15.25 2.75 14.3546 2.75 13.25V7.25C2.75 6.14543 3.64543 5.25 4.75 5.25Z";
const VE = hopThang({
  khung: "M15.25 8.917V7.25C15.25 6.146 14.355 5.25 13.25 5.25H4.75C3.645 5.25 2.75 6.146 2.75 7.25V13.25C2.75 14.354 3.645 15.25 4.75 15.25H8.917",
  nen: NEN,
  to: "M9.5 14c0-2.481 2.019-4.5 4.5-4.5 .722 0 1.395 .187 2 .49v-2.24c0-1.517-1.233-2.75-2.75-2.75H4.75c-1.517 0-2.75 1.233-2.75 2.75v5.5c0 1.517 1.233 2.75 2.75 2.75h5.24c-.303-.605-.49-1.278-.49-2Z",
  toD: "M4.75 4.5C3.23069 4.5 2 5.73128 2 7.25V13.25C2 14.7687 3.23069 16 4.75 16H9.96762C9.66829 15.3975 9.5 14.7185 9.5 14C9.5 11.5144 11.5144 9.5 14 9.5C14.7185 9.5 15.3975 9.66829 16 9.96762V7.25C16 5.73128 14.7693 4.5 13.25 4.5H4.75Z",
  ho: HO,
}, (c, s) => (/fill/.test(s) ? mang("kinh", VANH, c, 'fill-rule="evenodd"') : net("kinh", KINH, c)) + net("kinh", CAN, c));
const HOP = batNap(248);
export default {
  y: "Kính lúp lia một vòng vào giữa mặt thùng để tìm, thùng lún xuống hé hai cánh nắp ra cho soi, kính lùi về thì nắp sập lại, băng dính vỗ xuống trễ",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -8, 330G 14, 580G 0, 680G -3, 820G 0", s: "130O .88, 280G .85, 460L .85, 580G 1, 680G .95, 820G 1" },
    quang: { o: "14 14", up: "kinh", s: "130L 1, 250G .93, 460L .93, 600G 1" },
    giua: { ...lia, tx: nua(lia.tx), ty: nua(lia.ty) },
    ...HOP,
    // Fill: khe băng dính rút ngắn lên lúc kính ở ngay dưới, để không chạm khoảng hở quanh kính.
    bangt: { ...HOP.bang, sy: "240L 1, 330G .72, 440L .72, 580G 1" },
  }, { tron: true }),
  // Outline Duo: nền đã khoét sẵn quanh chỗ nghỉ của kính, thêm lỗ đi theo kính lúc kính vào lòng thùng.
  ve: { ...VE, "outline-duo": khoet(HO, mang("than", NEN, 2, 'opacity=".3"'), "n") + VE["outline-duo"].replace(mang("than", NEN, 2, 'opacity=".3"'), ""), fill: VE.fill.replaceAll('data-part="bang"', 'data-part="bangt"') },
};
