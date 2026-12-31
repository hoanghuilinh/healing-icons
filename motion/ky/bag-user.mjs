import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Túi dùng chung cho cả họ bag-*. "deo" là chỗ tay cầm ở đỉnh quai (không có hình): cả quai và túi đu quanh đó.
// Thân túi mềm: treo ở miệng (y 4.75), đáy xiên thêm theo riêng nó nên luôn tới trễ hơn miệng. Chân quai vẽ dài xuống trong lòng túi rồi bị che từ miệng trở xuống.
const QUAI = "M9 9.3333V4a3 3 0 0 1 6 0v5.3333", QUAIK = "M10 4a2 2 0 0 1 4 0v5.3333H16V4a4 4 0 0 0-8 0v5.3333h2z", che = (y) => den("tui", `M5.3333 ${y}h13.3333V22.6667H5.3333z`);
/** Túi và dấu ở bốn style.
 * mep: [chỗ hở vai phải "14.7194 7.27219", x đầu nét đáy]; nen: nền nhạt Outline Duo của hình gốc;
 * to, toD: thân Fill, Fill Duo đã khuyết sẵn, KHÔNG kèm quai (cắt đoạn quai của hình gốc, nối thẳng 12.667 4H5.333);
 * ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết 0,15 đến 0,4 để mép túi không có khấc; dau(màu, style). */
export const tuiXach = ({ mep: [vai, day], nen, to, toD, ho }, dau) => {
  const khung = net("tui", `M${vai}L19.5453 8.7685C19.4253 7.3912 18.272 6.3327 16.8893 6.3327H7.112C5.7293 6.3327 4.5747 7.39 4.4561 8.7685L3.5868 18.7685C3.4508 20.3259 4.6801 21.666 6.2428 21.666H${day}`);
  return {
    outline: khoet(che(6.6667), net("quai", QUAI), "q") + khung + dau(2, "outline"),
    "outline-duo": mang("tui", nen, 2, 'opacity=".3"') + khoet(che(6.6667), net("quai", QUAI), "q") + khung + dau(1, "outline-duo"),
    fill: khoet(ho, mang("tui", to)) + mang("quai", QUAIK) + dau(2, "fill"),
    "fill-duo": khoet(ho, mang("tui", toD, 2, 'opacity=".4"')) + khoet(che(5.3333), mang("quai", QUAIK), "q") + dau(1, "fill-duo"),
  };
};
/** Túi bị dấu hích lúc T: văng sang trái quanh đỉnh quai `do_` độ và nảy lên `nhac` làm quai chùng, rồi rơi về kéo quai căng lại; đáy túi (k) văng trễ hơn miệng một nhịp và quật qua bên kia sau cùng. */
export const duTui = (T, { do_ = 4.5, xien = 4, nhac = 1.2, dai = 140, giu = 40, ve = 190, cong = "O" } = {}) => {
  const a = T + dai, b = a + giu, c = b + ve, d = c + 130;
  return {
    deo: { o: "12 1", r: `${T}L 0, ${a}${cong} ${do_}, ${b}L ${do_}, ${c}G ${-do_ * 0.16}, ${d}G 0`, ty: `${T}L 0, ${T + 30}L .1333, ${c}L .1333, ${d}G 0` },
    tui: { o: "12 6.3333", up: "deo", k: `${T + 20}L 0, ${a + 35}${cong} ${-xien}, ${b + 45}L ${-xien}, ${c + 45}G ${xien * 0.3}, ${d + 30}G 0`, ty: `${T}L 0, ${a}${cong} ${-nhac}, ${b}L ${-nhac}, ${c - 30}F .2667, ${d}G 0`, sy: `${T}L 1, ${a}${cong} .96, ${b}L .96, ${c}G 1.025, ${d + 30}G 1` },
    quai: { o: "12 6.3333", up: "deo", ty: `${T + 30}L 0, ${a + 40}G .4667, ${b + 40}L .4667, ${c - 10}F 0` },
  };
};

const tron = (r) => `M19.3333 ${14.6667 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const VAI = "M22.1348 23.3333H16.532C15.9897 23.3333 15.478 23.0684 15.1623 22.6244C14.8524 22.1876 14.7716 21.6276 14.9461 21.1271C15.5972 19.2573 17.3601 18.0001 19.3335 18.0001C21.3068 18.0001 23.0697 19.2573 23.7215 21.1277C23.8953 21.6277 23.8145 22.1876 23.5047 22.6245C23.1889 23.0685 22.6771 23.3333 22.1348 23.3333Z";
const HO = den("dau", tron(3.4667)) + den("vai", VAI, 'stroke="#000" stroke-width="3.2"');
export default {
  y: "Người nhỏ cúi đầu rụt vai rồi ngẩng phắt lên, vai hạ xuống, hích túi văng quanh tay cầm, quai chùng lại, đáy túi mềm quật theo sau rồi túi rơi về kéo quai căng",
  spec: spec(880, {
    dau: { o: "19.3333 14.6667", ty: "160G 1.5333, 210G 1.5333, 390G -1.1333, 450G -1.1333, 620O .1333, 760G 0", tx: "160G -.5333, 210G -.5333, 390G .7333, 450G .7333, 620G 0" },
    vai: { o: "19.3333 23.3333", ty: "160G .2667, 210G .2667, 390G 0", sy: "160G .92, 210G .92, 390G .93, 450G .93, 620O 1, 760G 1" },
    ...duTui(265, { dai: 150, cong: "S" }),
  }, { tron: true }),
  ve: tuiXach({
    mep: ["19.6259 9.6963", 11.8875], ho: HO,
    nen: "M16.8895 6.3333C18.272 6.3334 19.4271 7.3909 19.5457 8.7695L19.7111 10.6849C19.5867 10.6733 19.4608 10.6667 19.3335 10.6667C17.1244 10.6667 15.3335 12.4576 15.3335 14.6667C15.3335 15.4909 15.5832 16.2567 16.0105 16.8932C14.7331 17.6332 13.7099 18.7935 13.1485 20.2213C12.9759 20.69 12.8563 21.1624 12.8569 21.6667H6.241C4.6772 21.6665 3.4489 20.3267 3.5847 18.7695L4.4545 8.7695C4.5745 7.3909 5.7294 6.3333 7.1121 6.3333H16.8895Z",
    to: "M13.0613 20.468a6.6667 6.6667 0 0 1 2.952-3.5733 4 4 0 0 1 4.7227-5.976l-.1947-2.236A3.6467 3.6467 0 0 0 16.8893 5.3333H7.1107a3.6453 3.6453 0 0 0-3.652 3.3493l-.8693 10c-.0893 1.0213.2573 2.04.9493 2.796a3.6667 3.6667 0 0 0 2.7027 1.1893H13a3.64 3.64 0 0 1 .0613-2.2Z",
    toD: "M20.542 8.6827C20.3753 6.7733 18.806 5.3333 16.89 5.3333H7.1113C5.1953 5.3333 3.6247 6.7733 3.4593 8.6827L2.59 18.6827C2.5007 19.704 2.8473 20.7227 3.5393 21.4787C4.2313 22.2347 5.2167 22.668 6.242 22.668H12.9964C12.7932 21.9568 12.8066 21.1891 13.0574 20.4695C13.5941 18.9285 14.6607 17.6764 16.0104 16.8941C15.5828 16.2575 15.3333 15.4912 15.3333 14.6667C15.3333 12.4576 17.1243 10.6667 19.3333 10.6667C19.8265 10.6667 20.2988 10.7559 20.7351 10.9192L20.542 8.6827Z",
  }, (c) => khoet(den("dau", tron(3.2267)), mang("vai", VAI, c), "v") + mang("dau", tron(2), c)),
};
