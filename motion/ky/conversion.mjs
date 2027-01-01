import { spec, mang, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { tach } from "../ky-td/_td.mjs";
import { ten, veBo, NGHI } from "./arrows-opposite-direction-x.mjs";
// Hai nét mỗi nét một ngạnh: dùng lại mũi tên của arrows-opposite-direction-x, bỏ ngạnh thứ hai.
const A = ten("a", [20.3333, 9.6667], [3.6667, 9.6667], [[14.3333, 3.6667], [14.3333, 15.6667]], { them: 6, xoe: true });
const B = ten("b", [3.6667, 14.3333], [20.3333, 14.3333], [[9.6667, 20.3333], [9.6667, 8.3333]], { them: 6, xoe: true });
const bo = (s, n) => s.replace(new RegExp(`<path[^>]*data-part="${n}"[^>]*/>`), ""), mot = (k) => Object.fromEntries(Object.entries(k).filter(([n]) => !/2$/.test(n)));
/** mui, duoi: quãng đầu mũi và đuôi của mỗi nét đi dọc hướng chỉ của nó; bat: ngạnh bật ra (độ, âm là gập về thân); gian: hai nét giãn khỏi nhau theo chiều dọc. */
export const dao = (dur, { mui, duoi, bat, gian }) => {
  const am = (s) => s.replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${-v}`), M = track("tx", mui, dur), D = track("tx", duoi, dur), G = track("tx", gian, dur);
  // Nền nhạt là hình bình hành nối hai nét: cạnh trên đúng bằng nét trên, cạnh dưới đúng bằng nét dưới.
  const nen = khung(dur, "4 9.6667", undefined, (t) => { const m = tai(M, t), d = tai(D, t), g = tai(G, t); return { tx: d, ty: -g, ...tach((16 + m - d) / 16, 0, (-m - d) / 4.6667, (4.6667 + 2 * g) / 4.6667) }; }, [1, 2, dur - 3, dur - 2]);
  return spec(dur, { ...NGHI(dur), ...mot(A.di(dur, { mui, duoi, xoe: bat, ty: am(gian) })), ...mot(B.di(dur, { mui, duoi, xoe: bat, ty: gian })), nen }, { tron: true });
};
const DUR = 900;
export default {
  y: "Hai nét là hai lưỡi dao bấm: cùng rụt lùi về phía đuôi, ngạnh gập sát thân, rồi phóng ngược chiều nhau, đúng lúc hai mũi lướt qua mặt nhau thì hai ngạnh bật tách ra và hai lưỡi giãn khỏi nhau một chút, lao tới hết cỡ rồi khựng lại, ngạnh rung về chỗ",
  spec: dao(DUR, {
    mui: "175S -9.6, 215L -9.6, 395S 1.6, 450L 1.6, 640S -.4, 790S 0", duoi: "175S -1.4, 215L -1.4, 395S 2, 450L 2, 640S -.4, 790S 0",
    bat: "175S -16, 215L -16, 262L -16, 375O 15, 450L 13, 640S -5, 790S 0", gian: "175S -.3, 215L -.3, 262L -.3, 375O 1.1, 450L .9, 640S 0",
  }),
  ve: veBo([
    { net: "M3.6667 9.6667 20.3333 9.6667 14.3333 3.6667", dong: (c) => bo(A.net(c), "a2"), to: "M3.6667 10.6667h16.6666a1 1 0 0 0 .924-.6173c.1533-.3733.0693-.804-.2173-1.0893l-6-6.0001c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l4.2933 4.2933H3.6667c-.552 0-1 .448-1 1s.448 1 1 1Z" },
    { phu: true, net: "M20.3333 14.3333 3.6667 14.3333 9.6667 20.3333", dong: (c) => bo(B.net(c), "b2"), to: "M20.3333 13.3333H3.6667a1 1 0 0 0-.924.6173c-.1533.3733-.0693.804.2173 1.0893l6 6c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-4.2933-4.2933h14.2532c.552 0 1-.448 1-1s-.448-1-1-1Z" },
  ], mang("nen", "M4 9.6667H20V14.3333H4V9.6667Z", 2, 'opacity=".3"')),
};
