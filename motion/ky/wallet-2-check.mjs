import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { veTich, HO_TICH, MEP_TICH, dongDau } from "./wallet-check.mjs";
const NAP = "M3 8.6667C3 6.356 4.6653 4.3827 6.9427 3.9933L15.692 2.5C16.2707 2.4013 16.8467 2.6933 17.1093 3.2187";
const NAPT = "M15.86 3.4853a.3333 .3333 0 0 1 .3547 .18zm0 0-8.7493 1.4933A3.7413 3.7413 0 0 0 4 8.6667a1 1 0 0 1-2 0 5.7413 5.7413 0 0 1 4.7733-5.6587l8.7507-1.4933a2.3333 2.3333 0 0 1 2.48 1.2573 1 1 0 1 1-1.7893 .8933";
const NAPD = "M18.0037 2.7714C17.5443 1.8524 16.5369 1.3415 15.5239 1.5142L6.7741 3.0076C4.0167 3.479 2 5.8685 2 8.6666C2 8.7048 2.0022 8.7427 2.0065 8.7803C2.1201 6.857 3.7148 5.3333 5.6667 5.3333H18.3333C18.5644 5.3333 18.7905 5.3547 19.0099 5.3956C18.9809 5.3103 18.9521 5.2249 18.9233 5.1393C18.6509 4.3318 18.3753 3.5146 18.0037 2.7714Z";
// Quai cài: đầu tròn bên trái trượt được, kéo dài sang phải và bị cắt theo đúng góc bo của gốc quai (goc, đi theo thân) nên thụt vào nét vẫn dày đúng 1,5.
const goc = (x, r, y1, y2) => den("than", `M${x} ${y1}A${r} ${r} 0 0 1 ${x + r} ${y1 + r}V${y2 - r}A${r} ${r} 0 0 1 ${x} ${y2}V18.6667H53.3333V8H${x}z`);
const phang = (part, d, c) => net(part, d, c).replaceAll('linecap="round"', 'linecap="butt"');
const quai = (c) => phang("than", "M21 11C21.736 11 22.3333 11.5973 22.3333 12.3333V14.3333C22.3333 15.0693 21.736 15.6667 21 15.6667", c) + khoet(goc(21, 2.3333, 10, 16.6667), phang("dai", "M21.2667 15.6667H17.3333C16.0453 15.6667 15 14.6213 15 13.3333C15 12.044 16.0453 11 17.3333 11H21.2667", c), "g");
const HOC = "M29.3333 15.6667H17.3333C16.0453 15.6667 15 14.6213 15 13.3333C15 12.044 16.0453 11 17.3333 11H29.3333z";
/** Ví wallet-2-<dấu> (nắp chéo, quai cài bên phải, dấu ở góc dưới trái) ở bốn style. Tham số như `vi` trong wallet-check.mjs; mep nối tới "V" của cạnh trái; nen không có hốc quai cài (hốc tự khoét, đi theo quai). */
export const vi2 = ({ khung: [a, b], nen, mep, ho, hoN }, dau) => {
  const KHUNG = `M21 11V9C21 7.5267 19.8067 6.3333 18.3333 6.3333H5.6667C4.1933 6.3333 3 7.5267 3 9V${b}M${a} 20.3333H18.3333C19.8067 20.3333 21 19.14 21 17.6667V15.6667`;
  const than = `M5.6667 5.3333H18.3333C20.356 5.3333 22 6.9773 22 9V17.6667C22 19.6893 20.356 21.3333 18.3333 21.3333H${mep}9C2 6.9773 3.644 5.3333 5.6667 5.3333Z`, nhat = khoet(den("dai", HOC), mang("than", nen, 2, 'opacity=".3"'), "h");
  const tron = net("nap", NAP) + net("than", KHUNG) + quai(1);
  return {
    outline: tron + dau(2, "outline"),
    "outline-duo": (hoN ? khoet(hoN, nhat) : nhat) + tron + dau(1, "outline-duo"),
    fill: mang("nap", NAPT, 1, 'fill-rule="evenodd"') + khoet(den("dai", "M18.6667 17.3333C16.4581 17.3333 14.6667 15.5419 14.6667 13.3333C14.6667 11.1248 16.4581 9.3333 18.6667 9.3333H28V17.3333z") + ho, mang("than", than)) + khoet(goc(22, 1.3333, 11.3333, 15.3333), mang("dai", "M29.3333 15.3333H18.6667C17.5627 15.3333 16.6667 14.4373 16.6667 13.3333C16.6667 12.2293 17.5627 11.3333 18.6667 11.3333H29.3333z", 2), "g") + dau(2, "fill"),
    "fill-duo": mang("napd", NAPD, 2, 'opacity=".2"') + khoet(ho, mang("than", than, 2, 'opacity=".4"')) + khoet(goc(21.3333, 1.3333, 11, 15.6667), mang("dai", HOC), "g") + dau(1, "fill-duo"),
  };
};
/** Ví bị hích lúc T: cả ví nảy nghiêng `do_` độ quanh góc dưới phải, quai cài tuột ra (thụt 1,4), nắp chéo hé theo, rồi ví đáp và quai bấm tách vào chỗ. Dài 370 ms. */
export const batKhuy = (T, { do_ = 3.6, thut = 1.8667, nap = 3, tre = 25 } = {}) => {
  const a = T + 110, b = a + 40, c = T + 270, d = T + 370, t = T + tre;
  return {
    than: { o: "21 21.3333", r: `${T}L 0, ${a}O ${do_}, ${b}G ${do_}, ${c}F 0, ${c + 45}O .7, ${d}G 0`, tx: `${T}L 0, ${a}O -.4, ${b}G -.4, ${c}F 0` },
    dai: { o: "17.3333 13.3333", up: "than", tx: `${t}L 0, ${t + 90}O ${thut}, ${b + 20}G ${thut}, ${c}F -.2, ${d}G 0` },
    nap: { o: "3 8.6667", up: "than", r: `${t}L 0, ${t + 115}O ${-nap}, ${b + 25}G ${-nap}, ${c + 10}F 0` },
    napd: { o: "2.1333 8.6667", up: "than", r: `${t}L 0, ${t + 115}O ${-nap}, ${b + 25}G ${-nap}, ${c + 10}F 0` },
  };
};
const DUR = 880, T = 410;
export default {
  y: "Con dấu nhấc chéo lên, nét tích quất ra, đóng phập xuống góc ví làm ví nảy nghiêng, quai cài tuột ra, nắp hé, rồi ví đáp và quai bấm tách vào chỗ",
  spec: spec(DUR, { ...dongDau(T, DUR), ...batKhuy(T) }, { tron: true }),
  ve: vi2({
    khung: [13.3343, 10.0025], mep: MEP_TICH, ho: HO_TICH, hoN: HO_TICH,
    nen: "M21 13.3333v-4.6667c0-1.4733-1.1933-2.6667-2.6667-2.6667H5.6667c-1.4733 0-2.6667 1.1933-2.6667 2.6667v2.1255c0 .1464 .2361 .1879 .356 .1539c.6295-.178 1.2916-.2768 1.9773-.2768c4.0436 0 7.3333 3.2897 7.3333 7.3333c0 .7193-.1085 1.4127-.3035 2.0696c-.026 .0877 .076 .2612 .2956 .2612h5.6745c1.4733 0 2.6667-1.1933 2.6667-2.6667Z",
  }, veTich),
};
