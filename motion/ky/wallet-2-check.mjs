import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { veTich, HO_TICH, MEP_TICH, dongDau } from "./wallet-check.mjs";
const NAP = "M2.25 6.5C2.25 4.767 3.499 3.287 5.207 2.995L11.769 1.875C12.203 1.801 12.635 2.02 12.832 2.414";
const NAPT = "M11.895 2.614a.25 .25 0 0 1 .266 .135zm0 0-6.562 1.12A2.806 2.806 0 0 0 3 6.5a.75 .75 0 0 1-1.5 0 4.306 4.306 0 0 1 3.58-4.244l6.563-1.12a1.75 1.75 0 0 1 1.86 .943 .75 .75 0 1 1-1.342 .67";
const NAPD = "M13.5028 2.07856C13.1582 1.38927 12.4027 1.0061 11.6429 1.13564L5.08061 2.25569C3.01253 2.60925 1.5 4.40138 1.5 6.49997C1.5 6.5286 1.50164 6.55704 1.50485 6.58519C1.59004 5.14276 2.78612 4 4.25 4H13.75C13.9233 4 14.0929 4.01603 14.2574 4.04668C14.2357 3.98275 14.2141 3.91867 14.1925 3.85451C13.9882 3.24883 13.7815 2.63594 13.5028 2.07856Z";
// Quai cài: đầu tròn bên trái trượt được, kéo dài sang phải và bị cắt theo đúng góc bo của gốc quai (goc, đi theo thân) nên thụt vào nét vẫn dày đúng 1,5.
const goc = (x, r, y1, y2) => den("than", `M${x} ${y1}A${r} ${r} 0 0 1 ${x + r} ${y1 + r}V${y2 - r}A${r} ${r} 0 0 1 ${x} ${y2}V14H40V6H${x}z`);
const phang = (part, d, c) => net(part, d, c).replaceAll('linecap="round"', 'linecap="butt"');
const quai = (c) => phang("than", "M15.75 8.25C16.302 8.25 16.75 8.698 16.75 9.25V10.75C16.75 11.302 16.302 11.75 15.75 11.75", c) + khoet(goc(15.75, 1.75, 7.5, 12.5), phang("dai", "M15.95 11.75H13C12.034 11.75 11.25 10.966 11.25 10C11.25 9.033 12.034 8.25 13 8.25H15.95", c), "g");
const HOC = "M22 11.75H13C12.034 11.75 11.25 10.966 11.25 10C11.25 9.033 12.034 8.25 13 8.25H22z";
/** Ví wallet-2-<dấu> (nắp chéo, quai cài bên phải, dấu ở góc dưới trái) ở bốn style. Tham số như `vi` trong wallet-check.mjs; mep nối tới "V" của cạnh trái; nen không có hốc quai cài (hốc tự khoét, đi theo quai). */
export const vi2 = ({ khung: [a, b], nen, mep, ho, hoN }, dau) => {
  const KHUNG = `M15.75 8.25V6.75C15.75 5.645 14.855 4.75 13.75 4.75H4.25C3.145 4.75 2.25 5.645 2.25 6.75V${b}M${a} 15.25H13.75C14.855 15.25 15.75 14.355 15.75 13.25V11.75`;
  const than = `M4.25 4H13.75C15.267 4 16.5 5.233 16.5 6.75V13.25C16.5 14.767 15.267 16 13.75 16H${mep}6.75C1.5 5.233 2.733 4 4.25 4Z`, nhat = khoet(den("dai", HOC), mang("than", nen, 2, 'opacity=".3"'), "h");
  const tron = net("nap", NAP) + net("than", KHUNG) + quai(1);
  return {
    outline: tron + dau(2, "outline"),
    "outline-duo": (hoN ? khoet(hoN, nhat) : nhat) + tron + dau(1, "outline-duo"),
    fill: mang("nap", NAPT, 1, 'fill-rule="evenodd"') + khoet(den("dai", "M14 13C12.3436 13 11 11.6564 11 10C11 8.34357 12.3436 7 14 7H21V13z") + ho, mang("than", than)) + khoet(goc(16.5, 1, 8.5, 11.5), mang("dai", "M22 11.5H14C13.172 11.5 12.5 10.828 12.5 10C12.5 9.172 13.172 8.5 14 8.5H22z", 2), "g") + dau(2, "fill"),
    "fill-duo": mang("napd", NAPD, 2, 'opacity=".2"') + khoet(ho, mang("than", than, 2, 'opacity=".4"')) + khoet(goc(16, 1, 8.25, 11.75), mang("dai", HOC), "g") + dau(1, "fill-duo"),
  };
};
/** Ví bị hích lúc T: cả ví nảy nghiêng `do_` độ quanh góc dưới phải, quai cài tuột ra (thụt 1,4), nắp chéo hé theo, rồi ví đáp và quai bấm tách vào chỗ. Dài 370 ms. */
export const batKhuy = (T, { do_ = 3.6, thut = 1.4, nap = 3, tre = 25 } = {}) => {
  const a = T + 110, b = a + 40, c = T + 270, d = T + 370, t = T + tre;
  return {
    than: { o: "15.75 16", r: `${T}L 0, ${a}O ${do_}, ${b}G ${do_}, ${c}F 0, ${c + 45}O .7, ${d}G 0`, tx: `${T}L 0, ${a}O -.3, ${b}G -.3, ${c}F 0` },
    dai: { o: "13 10", up: "than", tx: `${t}L 0, ${t + 90}O ${thut}, ${b + 20}G ${thut}, ${c}F -.15, ${d}G 0` },
    nap: { o: "2.25 6.5", up: "than", r: `${t}L 0, ${t + 115}O ${-nap}, ${b + 25}G ${-nap}, ${c + 10}F 0` },
    napd: { o: "1.6 6.5", up: "than", r: `${t}L 0, ${t + 115}O ${-nap}, ${b + 25}G ${-nap}, ${c + 10}F 0` },
  };
};
const DUR = 880, T = 410;
export default {
  y: "Con dấu nhấc chéo lên, nét tích quất ra, đóng phập xuống góc ví làm ví nảy nghiêng, quai cài tuột ra, nắp hé, rồi ví đáp và quai bấm tách vào chỗ",
  spec: spec(DUR, { ...dongDau(T, DUR), ...batKhuy(T) }, { tron: true }),
  ve: vi2({
    khung: [10.0007, 7.5019], mep: MEP_TICH, ho: HO_TICH, hoN: HO_TICH,
    nen: "M15.75 10v-3.5c0-1.105-.895-2-2-2H4.25c-1.105 0-2 .895-2 2v1.5941c0 .1098 .1771 .1409 .267 .1154c.4721-.1335 .9687-.2076 1.483-.2076c3.0327 0 5.5 2.4673 5.5 5.5c0 .5395-.0814 1.0595-.2276 1.5522c-.0195 .0658 .057 .1959 .2217 .1959h4.2559c1.105 0 2-.895 2-2Z",
  }, veTich),
};
