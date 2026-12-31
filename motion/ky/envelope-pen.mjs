import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { biHich, phongBi } from "./envelope-ban.mjs";
const BUT = "M18.3945 21.6056L22.6095 17.3907C23.1301 16.87 23.1301 16.0257 22.6095 15.5051L21.8284 14.724C21.3077 14.2033 20.4635 14.2033 19.9428 14.724L15.7279 18.9389L14.6668 22.6668L18.3945 21.6056Z";
const BUTT = "M23.1559 14.6432L22.9323 14.4196L22.7087 14.196C21.8284 13.3139 20.2913 13.3145 19.4085 14.1953L15.1936 18.4101C15.0861 18.5176 15.0048 18.6477 14.9553 18.7909L13.7275 22.3521C13.6024 22.7141 13.6949 23.1152 13.9657 23.3853C14.1565 23.5761 14.4117 23.6783 14.6728 23.6783C14.7821 23.6783 14.8923 23.6607 14.9989 23.6236L18.5601 22.3957C18.7033 22.3463 18.8336 22.2649 18.9409 22.1575L23.1557 17.9427C23.5965 17.5019 23.8393 16.916 23.8393 16.2929C23.8393 15.6692 23.5967 15.0833 23.1559 14.6432Z";
// Cùng động từ với chat-bubble-pen: ngòi viết một gợn từ trái sang phải dưới phong bì, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N] = [150, 510, 24], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 13.4667 + 3.2667 * e, y: 22.6667 - 0.6667 * (1 - Math.cos(2 * Math.PI * e)), r: 10 - 28 * Math.min(1, e * 1.1) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.6667, het = 1 - lui / dai[N];
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
const ve = phongBi({
  y: 10.3924, x: 11.362,
  phu: (c) => (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c),
  phut: (c) => mang("but", BUTT, c),
});
// Fill Duo của icon này có nắp sâu hơn (nếp gấp ở y 5,25) nên vẽ riêng.
const HO = `<path data-part="but" fill="#000" stroke="#000" stroke-width="4" stroke-linejoin="round" d="${BUTT}"/>`;
ve["fill-duo"] = khoet(HO, mang("than", "M5 3.3333h14A3.6667 3.6667 0 0 1 22.6667 7v10a3.6667 3.6667 0 0 1-3.6667 3.6667H5A3.6667 3.6667 0 0 1 1.3333 17v-10A3.6667 3.6667 0 0 1 5 3.3333", 2, 'opacity=".4"'))
  + mang("than", "M1.3333 7A3.6667 3.6667 0 0 1 5 3.3333h14A3.6667 3.6667 0 0 1 22.6667 7z") + mang("napg", "M1.3333 7c0 .3643.198.6996.5169.8756l9.0227 4.9773c.702.3871 1.552.3872 2.254 0l9.0228-4.9775c.3189-.1759.5169-.5113.5169-.8756L21.2 5.6H2.8z") + mang("but", BUTT);
// Đuôi bút dựng sát cạnh phải nên phong bì ngả thêm một độ để nhường chỗ.
const hich = biHich(215, 150, 0.8, 240);
hich.than.r = hich.than.r.replace("-4,", "-5,").replace("-3.8", "-4.8");
export default {
  y: "Bút viết một nét gợn dưới phong bì, đuôi bút dựng lên hích phong bì ngả ra, nắp thư hé, rồi bút nhấc về chỗ và phong bì rơi về khép lại",
  spec: spec(900, {
    but: { o: "14.6667 22.6667", tx: `${moc((v) => v.x - 14.6667)}, 580G 2.0667, 730G -.2, 850G 0`, ty: `${moc((v) => v.y - 22.6667)}, 580G 0, 640G -.3333, 760G .1333, 850G 0`, r: `${moc((v) => v.r)}, 580G -18, 740G 1, 850G 0` },
    muc: { o: "18.4 21", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 525L ${n2(1 - Math.max(0, dai[N] - lui) / dai[N])}, 592G ${n2(-het)}`, op: `${T0 - 1}L 0, ${T0}L 1, 591L 1, 592L 0` },
    ...hich, napg: { ...hich.napd, o: "12 7" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, MUC + v])),
};
