import { spec, net, mang, AN } from "./_dung.mjs";
import { bongBong } from "./chat-bubble-check.mjs";
const BUT = "M18.3945 20.2723L22.6095 16.0573C23.1301 15.5367 23.1301 14.6924 22.6095 14.1717L21.8284 13.3907C21.3077 12.87 20.4635 12.87 19.9428 13.3907L15.7279 17.6056L14.6668 21.3335L18.3945 20.2723Z";
const BUTT = "M23.1527 13.3102L22.7055 12.863C21.8252 11.9808 20.2881 11.9815 19.4053 12.8623L15.1904 17.0771C15.0829 17.1845 15.0016 17.3147 14.9521 17.4579L13.7243 21.0191C13.5992 21.3811 13.6917 21.7821 13.9625 22.0523C14.1533 22.2431 14.4085 22.3452 14.6696 22.3452C14.7789 22.3452 14.8891 22.3276 14.9957 22.2905L18.5569 21.0627C18.7001 21.0132 18.8304 20.9319 18.9377 20.8244L23.1525 16.6096C23.5933 16.1688 23.8361 15.5829 23.8361 14.9599C23.8361 14.3361 23.5935 13.7503 23.1527 13.3102Z";
// Cùng động từ với user-pen: ngòi viết một gợn từ trái sang phải trong khoảng trống dưới bong bóng, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N] = [150, 510, 24], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 13.4667 + 4.6667 * e, y: 22.6 - 0.8 * (1 - Math.cos(2 * Math.PI * 1.5 * e)), r: 5 - 32 * Math.min(1, e * 1.2) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.6667, het = 1 - lui / dai[N];
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
const ve = bongBong({
  khung: "M21 9.0013V6.3333C21 4.8613 19.8067 3.6667 18.3333 3.6667H5.6667C4.1933 3.6667 3 4.8613 3 6.3333V21.6667L8 17.6667H11.5517",
  nen: "M5.6667 3.6667H18.3333C19.8067 3.6667 21 4.86 21 6.3333V10.0017C19.8532 9.9716 18.6967 10.3941 17.8215 11.2693L13.6065 15.4843C13.2453 15.8455 12.9823 16.2929 12.8425 16.7843L12.5365 17.6667H8L3 21.6667V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667Z",
  ho: `<path data-part="but" fill="#000" stroke="#000" stroke-width="4" stroke-linejoin="round" d="${BUTT}"/>`,
  phu: (c) => (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c),
  phut: (c) => mang("but", BUTT, c),
});
export default {
  y: "Bút viết một nét gợn dưới bong bóng, đuôi bút dựng lên hích bong bóng ngửa quanh đỉnh đuôi, rồi bút nhấc về chỗ và bong bóng rơi về",
  spec: spec(900, {
    but: { o: "14.6667 21.3333", tx: `${moc((v) => v.x - 14.6667)}, 575L 3.3333, 740G -.2667, 850G 0`, ty: `${moc((v) => v.y - 21.3333)}, 575L -.3333, 640G -.3333, 760G .1333, 850G 0`, r: `${moc((v) => v.r)}, 580G -26, 740G 1, 850G 0` },
    muc: { o: "18.4 21", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 525L ${n2(1 - Math.max(0, dai[N] - lui) / dai[N])}, 592G ${n2(-het)}`, op: `${T0 - 1}L 0, ${T0}L 1, 591L 1, 592L 0` },
    than: { o: "3 21.6667", r: "190G 0, 380O -6, 620G -6, 755G 1, 865G 0" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, MUC + v])),
};
