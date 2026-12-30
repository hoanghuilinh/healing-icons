import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Túi dùng chung cho cả họ bag-*. "deo" là chỗ tay cầm ở đỉnh quai (không có hình): cả quai và túi đu quanh đó.
// Thân túi mềm: treo ở miệng (y 4.75), đáy xiên thêm theo riêng nó nên luôn tới trễ hơn miệng. Chân quai vẽ dài xuống trong lòng túi rồi bị che từ miệng trở xuống.
const QUAI = "M6.75 7V3a2.25 2.25 0 0 1 4.5 0v4", QUAIK = "M7.5 3a1.5 1.5 0 0 1 3 0v4H12V3a3 3 0 0 0-6 0v4h1.5z", che = (y) => den("tui", `M4 ${y}h10V17H4z`);
/** Túi và dấu ở bốn style.
 * mep: [chỗ hở vai phải "14.7194 7.27219", x đầu nét đáy]; nen: nền nhạt Outline Duo của hình gốc;
 * to, toD: thân Fill, Fill Duo đã khuyết sẵn, KHÔNG kèm quai (cắt đoạn quai của hình gốc, nối thẳng 12.667 4H5.333);
 * ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết 0,15 đến 0,4 để mép túi không có khấc; dau(màu, style). */
export const tuiXach = ({ mep: [vai, day], nen, to, toD, ho }, dau) => {
  const khung = net("tui", `M${vai}L14.659 6.5764C14.569 5.5434 13.704 4.7495 12.667 4.7495H5.334C4.297 4.7495 3.431 5.5425 3.3421 6.5764L2.6901 14.0764C2.5881 15.2444 3.5101 16.2495 4.6821 16.2495H${day}`);
  return {
    outline: khoet(che(5), net("quai", QUAI), "q") + khung + dau(2, "outline"),
    "outline-duo": mang("tui", nen, 2, 'opacity=".3"') + khoet(che(5), net("quai", QUAI), "q") + khung + dau(1, "outline-duo"),
    fill: khoet(ho, mang("tui", to)) + mang("quai", QUAIK) + dau(2, "fill"),
    "fill-duo": khoet(ho, mang("tui", toD, 2, 'opacity=".4"')) + khoet(che(4), mang("quai", QUAIK), "q") + dau(1, "fill-duo"),
  };
};
/** Túi bị dấu hích lúc T: văng sang trái quanh đỉnh quai `do_` độ và nảy lên `nhac` làm quai chùng, rồi rơi về kéo quai căng lại; đáy túi (k) văng trễ hơn miệng một nhịp và quật qua bên kia sau cùng. */
export const duTui = (T, { do_ = 4.5, xien = 4, nhac = 0.9, dai = 140, giu = 40, ve = 190, cong = "O" } = {}) => {
  const a = T + dai, b = a + giu, c = b + ve, d = c + 130;
  return {
    deo: { o: "9 .75", r: `${T}L 0, ${a}${cong} ${do_}, ${b}L ${do_}, ${c}G ${-do_ * 0.16}, ${d}G 0`, ty: `${T}L 0, ${T + 30}L .1, ${c}L .1, ${d}G 0` },
    tui: { o: "9 4.75", up: "deo", k: `${T + 20}L 0, ${a + 35}${cong} ${-xien}, ${b + 45}L ${-xien}, ${c + 45}G ${xien * 0.3}, ${d + 30}G 0`, ty: `${T}L 0, ${a}${cong} ${-nhac}, ${b}L ${-nhac}, ${c - 30}F .2, ${d}G 0`, sy: `${T}L 1, ${a}${cong} .96, ${b}L .96, ${c}G 1.025, ${d + 30}G 1` },
    quai: { o: "9 4.75", up: "deo", ty: `${T + 30}L 0, ${a + 40}G .35, ${b + 40}L .35, ${c - 10}F 0` },
  };
};

const tron = (r) => `M14.5 ${11 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const VAI = "M16.6011 17.5H12.399C11.9923 17.5 11.6085 17.3013 11.3717 16.9683C11.1393 16.6407 11.0787 16.2207 11.2096 15.8453C11.6979 14.443 13.0201 13.5001 14.5001 13.5001C15.9801 13.5001 17.3023 14.443 17.7911 15.8458C17.9215 16.2208 17.8609 16.6407 17.6285 16.9684C17.3917 17.3014 17.0078 17.5 16.6011 17.5Z";
const HO = den("dau", tron(2.6)) + den("vai", VAI, 'stroke="#000" stroke-width="2.4"');
export default {
  y: "Người nhỏ cúi đầu rụt vai rồi ngẩng phắt lên, vai hạ xuống, hích túi văng quanh tay cầm, quai chùng lại, đáy túi mềm quật theo sau rồi túi rơi về kéo quai căng",
  spec: spec(880, {
    dau: { o: "14.5 11", ty: "160G 1.15, 210G 1.15, 390G -.85, 450G -.85, 620O .1, 760G 0", tx: "160G -.4, 210G -.4, 390G .55, 450G .55, 620G 0" },
    vai: { o: "14.5 17.5", ty: "160G .2, 210G .2, 390G 0", sy: "160G .92, 210G .92, 390G .93, 450G .93, 620O 1, 760G 1" },
    ...duTui(265, { dai: 150, cong: "S" }),
  }, { tron: true }),
  ve: tuiXach({
    mep: ["14.7194 7.27219", 8.91559], ho: HO,
    nen: "M12.6671 4.75C13.704 4.75004 14.5703 5.54318 14.6593 6.57715L14.7833 8.01367C14.69 8.00494 14.5956 8 14.5001 8C12.8433 8 11.5001 9.34317 11.5001 11C11.5001 11.6182 11.6874 12.1925 12.0079 12.6699C11.0498 13.2249 10.2824 14.0951 9.86141 15.166C9.73189 15.5175 9.64221 15.8718 9.64266 16.25H4.68074C3.50792 16.2499 2.58667 15.245 2.68855 14.0771L3.3409 6.57715C3.4309 5.54315 4.29706 4.75 5.33406 4.75H12.6671Z",
    to: "M9.796 15.351a5 5 0 0 1 2.214-2.68 3 3 0 0 1 3.542-4.482l-.146-1.677A2.735 2.735 0 0 0 12.667 4H5.333a2.734 2.734 0 0 0-2.739 2.512l-.652 7.5c-.067.766.193 1.53.712 2.097a2.75 2.75 0 0 0 2.027.892H9.75a2.73 2.73 0 0 1 .046-1.65Z",
    toD: "M15.4065 6.512C15.2815 5.08 14.1045 4 12.6675 4H5.3335C3.8965 4 2.7185 5.08 2.5945 6.512L1.9425 14.012C1.8755 14.778 2.1355 15.542 2.6545 16.109C3.1735 16.676 3.9125 17.001 4.6815 17.001H9.74728C9.59489 16.4676 9.60497 15.8918 9.79302 15.3521C10.1956 14.1964 10.9955 13.2573 12.0078 12.6706C11.6871 12.1931 11.5 11.6184 11.5 11C11.5 9.34317 12.8432 8 14.5 8C14.8699 8 15.2241 8.06695 15.5513 8.18938L15.4065 6.512Z",
  }, (c) => khoet(den("dau", tron(2.42)), mang("vai", VAI, c), "v") + mang("dau", tron(1.5), c)),
};
