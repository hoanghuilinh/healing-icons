import { spec, net, mang, AN } from "./_dung.mjs";
import { bongBong } from "./chat-bubble-check.mjs";
const BUT = "M13.7959 15.2042L16.9571 12.043C17.3476 11.6525 17.3476 11.0193 16.9571 10.6288L16.3713 10.043C15.9808 9.6525 15.3476 9.6525 14.9571 10.043L11.7959 13.2042L11.0001 16.0001L13.7959 15.2042Z";
const BUTT = "M17.3645 9.98263L17.0291 9.64723C16.3689 8.98563 15.2161 8.98613 14.554 9.64673L11.3928 12.8078C11.3122 12.8884 11.2512 12.986 11.2141 13.0934L10.2932 15.7643C10.1994 16.0358 10.2688 16.3366 10.4719 16.5392C10.615 16.6823 10.8064 16.7589 11.0022 16.7589C11.0842 16.7589 11.1668 16.7457 11.2468 16.7179L13.9177 15.797C14.0251 15.7599 14.1228 15.6989 14.2033 15.6183L17.3644 12.4572C17.695 12.1266 17.8771 11.6872 17.8771 11.2199C17.8771 10.7521 17.6951 10.3127 17.3645 9.98263Z";
// Cùng động từ với user-pen: ngòi viết một gợn từ trái sang phải trong khoảng trống dưới bong bóng, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N] = [150, 510, 24], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 10.1 + 3.5 * e, y: 16.95 - 0.6 * (1 - Math.cos(2 * Math.PI * 1.5 * e)), r: 5 - 32 * Math.min(1, e * 1.2) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.5, het = 1 - lui / dai[N];
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
const ve = bongBong({
  khung: "M15.75 6.751V4.75C15.75 3.646 14.855 2.75 13.75 2.75H4.25C3.145 2.75 2.25 3.646 2.25 4.75V16.25L6 13.25H8.6638",
  nen: "M4.25 2.75H13.75C14.855 2.75 15.75 3.645 15.75 4.75V7.50125C14.8899 7.47867 14.0225 7.79559 13.3661 8.45201L10.2049 11.6132C9.93398 11.8841 9.73672 12.2197 9.63184 12.5882L9.40234 13.25H6L2.25 16.25V4.75C2.25 3.645 3.145 2.75 4.25 2.75Z",
  ho: `<path data-part="but" fill="#000" stroke="#000" stroke-width="3" stroke-linejoin="round" d="${BUTT}"/>`,
  phu: (c) => (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c),
  phut: (c) => mang("but", BUTT, c),
});
export default {
  y: "Bút viết một nét gợn dưới bong bóng, đuôi bút dựng lên hích bong bóng ngửa quanh đỉnh đuôi, rồi bút nhấc về chỗ và bong bóng rơi về",
  spec: spec(900, {
    but: { o: "11 16", tx: `${moc((v) => v.x - 11)}, 575L 2.5, 740G -.2, 850G 0`, ty: `${moc((v) => v.y - 16)}, 575L -.25, 640G -.25, 760G .1, 850G 0`, r: `${moc((v) => v.r)}, 580G -26, 740G 1, 850G 0` },
    muc: { o: "13.8 15.75", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 525L ${n2(1 - Math.max(0, dai[N] - lui) / dai[N])}, 592G ${n2(-het)}`, op: `${T0 - 1}L 0, ${T0}L 1, 591L 1, 592L 0` },
    than: { o: "2.25 16.25", r: "190G 0, 380O -6, 620G -6, 755G 1, 865G 0" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, MUC + v])),
};
