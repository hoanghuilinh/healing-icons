import { spec, net, mang, AN } from "./_dung.mjs";
import { bongBong } from "./message-check.mjs";
const BUT = "M18.3945 19.9389L22.6095 15.724C23.1301 15.2033 23.1301 14.3591 22.6095 13.8384L21.8284 13.0573C21.3077 12.5367 20.4635 12.5367 19.9428 13.0573L15.7279 17.2723L14.6668 21.0001L18.3945 19.9389Z";
const BUTT = "M23.1485 12.961L22.9249 12.7374L22.7013 12.5138C21.8211 11.6317 20.284 11.6323 19.4012 12.5131L15.1863 16.728C15.0788 16.8355 14.9975 16.9656 14.948 17.1088L13.7201 20.67C13.5951 21.032 13.6876 21.4331 13.9584 21.7032C14.1492 21.894 14.4044 21.9961 14.6655 21.9961C14.7748 21.9961 14.8849 21.9785 14.9916 21.9415L18.5528 20.7136C18.696 20.6641 18.8263 20.5828 18.9336 20.4753L23.1484 16.2605C23.5892 15.8197 23.832 15.2339 23.832 14.6108C23.832 13.9871 23.5893 13.4012 23.1485 12.961Z";
// Cùng động từ với user-pen: ngòi viết một gợn từ trái sang phải trong khoảng trống dưới bong bóng, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N] = [150, 510, 24], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 13.4 + 4.2667 * e, y: 22.4667 - 0.8 * (1 - Math.cos(2 * Math.PI * 1.5 * e)), r: 5 - 29 * Math.min(1, e * 1.2) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.6667, het = 1 - lui / dai[N];
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
const ve = bongBong({
  khung: "M21.6667 8.7428V5.6667C21.6667 4.1947 20.4733 3 19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L11.1 18.9199",
  nen: "M19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L12.0582 19.2063L12.8425 16.4509C12.9823 15.9596 13.2453 15.5121 13.6065 15.1509L17.8215 10.936C18.8333 9.9241 20.2212 9.5173 21.5353 9.7155C21.5792 9.7221 21.6229 9.6379 21.6667 9.6458V5.6667C21.6667 4.1947 20.4733 3 19 3Z",
  // Một lỗ đi theo bút, một lỗ đi theo thân (hẹp hơn chút) để gốc đuôi không lòi góc nhọn khi bút dựng lên.
  ho: ["than", "but"].map((p) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${p === "than" ? 3.6 : 4}" stroke-linejoin="round" d="${BUTT}"/>`).join(""),
  phu: (c) => (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c),
  phut: (c) => mang("but", BUTT, c),
});
export default {
  y: "Bút viết một nét gợn dưới bong bóng, đuôi bút dựng lên hích bong bóng nghiêng quanh mũi đuôi, rồi bút nhấc về chỗ, bong bóng lắc trả một lần và đứng yên",
  spec: spec(900, {
    but: { o: "14.6667 21", tx: `${moc((v) => v.x - 14.6667)}, 575L 2.8667, 740G -.2667, 850G 0`, ty: `${moc((v) => v.y - 21)}, 575L 0, 640G -.1333, 760G .1333, 850G 0`, r: `${moc((v) => v.r)}, 580G -24, 740G 1, 850G 0` },
    muc: { o: "18.4 21", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 525L ${n2(1 - Math.max(0, dai[N] - lui) / dai[N])}, 592G ${n2(-het)}`, op: `${T0 - 1}L 0, ${T0}L 1, 591L 1, 592L 0` },
    than: { o: "7.6667 21.6667", r: "200G 0, 430S -6.5, 600G -6.5, 750G 2.4, 870G 0", tx: "200G 0, 430S .6267, 600G .6267, 750G -.16, 870G 0" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, MUC + v])),
};
