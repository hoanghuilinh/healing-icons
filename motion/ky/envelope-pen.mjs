import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { biHich, phongBi } from "./envelope-ban.mjs";
const BUT = "M13.7959 16.2042L16.9571 13.043C17.3476 12.6525 17.3476 12.0193 16.9571 11.6288L16.3713 11.043C15.9808 10.6525 15.3476 10.6525 14.9571 11.043L11.7959 14.2042L11.0001 17.0001L13.7959 16.2042Z";
const BUTT = "M17.3669 10.9824L17.1992 10.8147L17.0315 10.647C16.3713 9.98541 15.2185 9.98591 14.5564 10.6465L11.3952 13.8076C11.3146 13.8882 11.2536 13.9858 11.2165 14.0932L10.2956 16.7641C10.2018 17.0356 10.2712 17.3364 10.4743 17.539C10.6174 17.6821 10.8088 17.7587 11.0046 17.7587C11.0866 17.7587 11.1692 17.7455 11.2492 17.7177L13.9201 16.7968C14.0275 16.7597 14.1252 16.6987 14.2057 16.6181L17.3668 13.457C17.6974 13.1264 17.8795 12.687 17.8795 12.2197C17.8795 11.7519 17.6975 11.3125 17.3669 10.9824Z";
// Cùng động từ với chat-bubble-pen: ngòi viết một gợn từ trái sang phải dưới phong bì, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N] = [150, 510, 24], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 10.1 + 2.45 * e, y: 17 - (0.55 - 0.35 * e) * (1 - Math.cos(2 * Math.PI * 1.5 * e)), r: 10 - 28 * Math.min(1, e * 1.1) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.5, het = 1 - lui / dai[N];
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
const ve = phongBi({
  y: 7.7943, x: 8.5215,
  phu: (c) => (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c),
  phut: (c) => mang("but", BUTT, c),
});
// Fill Duo của icon này có nắp sâu hơn (nếp gấp ở y 5,25) nên vẽ riêng.
const HO = `<path data-part="but" fill="#000" stroke="#000" stroke-width="3" stroke-linejoin="round" d="${BUTT}"/>`;
ve["fill-duo"] = khoet(HO, mang("than", "M3.75 2.5h10.5A2.75 2.75 0 0 1 17 5.25v7.5a2.75 2.75 0 0 1-2.75 2.75H3.75A2.75 2.75 0 0 1 1 12.75v-7.5A2.75 2.75 0 0 1 3.75 2.5", 2, 'opacity=".4"'))
  + mang("than", "M1 5.25A2.75 2.75 0 0 1 3.75 2.5h10.5A2.75 2.75 0 0 1 17 5.25z") + mang("napg", "M1 5.25c0 .2732.1485.5247.3877.6567l6.767 3.733c.5265.2903 1.164.2904 1.6905 0l6.7671-3.7331c.2392-.1319.3877-.3835.3877-.6567L15.9 4.2H2.1z") + mang("but", BUTT);
// Đuôi bút dựng sát cạnh phải nên phong bì ngả thêm một độ để nhường chỗ.
const hich = biHich(215, 150, 0.8, 240);
hich.than.r = hich.than.r.replace("-4,", "-5,").replace("-3.8", "-4.8");
export default {
  y: "Bút viết một nét gợn dưới phong bì, đuôi bút dựng lên hích phong bì ngả ra, nắp thư hé, rồi bút nhấc về chỗ và phong bì rơi về khép lại",
  spec: spec(900, {
    but: { o: "11 17", tx: `${moc((v) => v.x - 11)}, 580G 1.55, 730G -.15, 850G 0`, ty: `${moc((v) => v.y - 17)}, 580G -.3, 640G -.25, 760G .1, 850G 0`, r: `${moc((v) => v.r)}, 580G -18, 740G 1, 850G 0` },
    muc: { o: "13.8 15.75", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 525L ${n2(1 - Math.max(0, dai[N] - lui) / dai[N])}, 592G ${n2(-het)}`, op: `${T0 - 1}L 0, ${T0}L 1, 591L 1, 592L 0` },
    ...hich, napg: { ...hich.napd, o: "9 5.25" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, MUC + v])),
};
