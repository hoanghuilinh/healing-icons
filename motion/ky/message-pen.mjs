import { spec, net, mang, AN } from "./_dung.mjs";
import { bongBong } from "./message-check.mjs";
const BUT = "M13.7959 14.9542L16.9571 11.793C17.3476 11.4025 17.3476 10.7693 16.9571 10.3788L16.3713 9.793C15.9808 9.4025 15.3476 9.4025 14.9571 9.793L11.7959 12.9542L11.0001 15.7501L13.7959 14.9542Z";
const BUTT = "M17.3614 9.72076L17.1937 9.55306L17.026 9.38536C16.3658 8.72376 15.213 8.72426 14.5509 9.38486L11.3897 12.546C11.3091 12.6266 11.2481 12.7242 11.211 12.8316L10.2901 15.5025C10.1963 15.774 10.2657 16.0748 10.4688 16.2774C10.6119 16.4205 10.8033 16.4971 10.9991 16.4971C11.0811 16.4971 11.1637 16.4839 11.2437 16.4561L13.9146 15.5352C14.022 15.4981 14.1197 15.4371 14.2002 15.3565L17.3613 12.1954C17.6919 11.8648 17.874 11.4254 17.874 10.9581C17.874 10.4903 17.692 10.0509 17.3614 9.72076Z";
// Cùng động từ với user-pen: ngòi viết một gợn từ trái sang phải trong khoảng trống dưới bong bóng, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N] = [150, 510, 24], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 10.05 + 3.2 * e, y: 16.85 - 0.6 * (1 - Math.cos(2 * Math.PI * 1.5 * e)), r: 5 - 29 * Math.min(1, e * 1.2) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.5, het = 1 - lui / dai[N];
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
const ve = bongBong({
  khung: "M16.25 6.5571V4.25C16.25 3.146 15.355 2.25 14.25 2.25H3.75C2.645 2.25 1.75 3.146 1.75 4.25V11.25C1.75 12.354 2.645 13.25 3.75 13.25H5.75V16.25L8.325 14.1899",
  nen: "M14.25 2.25H3.75C2.645 2.25 1.75 3.146 1.75 4.25V11.25C1.75 12.354 2.645 13.25 3.75 13.25H5.75V16.25L9.04368 14.4047L9.63187 12.3382C9.73676 11.9697 9.934 11.6341 10.2049 11.3632L13.3661 8.20201C14.125 7.44311 15.1659 7.13799 16.1515 7.28665C16.1844 7.29161 16.2172 7.2284 16.25 7.23438V4.25C16.25 3.146 15.355 2.25 14.25 2.25Z",
  // Một lỗ đi theo bút, một lỗ đi theo thân (hẹp hơn chút) để gốc đuôi không lòi góc nhọn khi bút dựng lên.
  ho: ["than", "but"].map((p) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${p === "than" ? 2.7 : 3}" stroke-linejoin="round" d="${BUTT}"/>`).join(""),
  phu: (c) => (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c),
  phut: (c) => mang("but", BUTT, c),
});
export default {
  y: "Bút viết một nét gợn dưới bong bóng, đuôi bút dựng lên hích bong bóng nghiêng quanh mũi đuôi, rồi bút nhấc về chỗ, bong bóng lắc trả một lần và đứng yên",
  spec: spec(900, {
    but: { o: "11 15.75", tx: `${moc((v) => v.x - 11)}, 575L 2.15, 740G -.2, 850G 0`, ty: `${moc((v) => v.y - 15.75)}, 575L 0, 640G -.1, 760G .1, 850G 0`, r: `${moc((v) => v.r)}, 580G -24, 740G 1, 850G 0` },
    muc: { o: "13.8 15.75", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 525L ${n2(1 - Math.max(0, dai[N] - lui) / dai[N])}, 592G ${n2(-het)}`, op: `${T0 - 1}L 0, ${T0}L 1, 591L 1, 592L 0` },
    than: { o: "5.75 16.25", r: "190G 0, 380O -6.5, 600G -6.5, 750G 2.4, 870G 0", tx: "190G 0, 380O .47, 600G .47, 750G -.12, 870G 0" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, MUC + v])),
};
