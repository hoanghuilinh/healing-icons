import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho họ text-*: tờ văn bản ("than"), hai dòng chữ đi theo tờ, đĩa dấu ("dia") tâm 14 13 bán kính 4.
const VIEN = "M20.3333 9.168V5.6667a2.6667 2.6667 0 0 0-2.6667-2.6667H6.3333a2.6667 2.6667 0 0 0-2.6667 2.6667v12.6667a2.6667 2.6667 0 0 0 2.6667 2.6667H11.1848", NEN = "M17.6667 3H6.3333a2.6667 2.6667 0 0 0-2.6667 2.6667v12.6667a2.6667 2.6667 0 0 0 2.6667 2.6667h11.3333a2.6667 2.6667 0 0 0 2.6667-2.6667V5.6667a2.6667 2.6667 0 0 0-2.6667-2.6667Z", KHOI = "M17.6667 2H6.3333A3.6667 3.6667 0 0 0 2.6667 5.6667v12.6667a3.6667 3.6667 0 0 0 3.6667 3.6667h11.3333a3.6667 3.6667 0 0 0 3.6667-3.6667V5.6667a3.6667 3.6667 0 0 0-3.6667-3.6667Z";
const tron = (r) => `M18.6667 ${17.3333 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const ghi = (moc, f) => moc.map((m) => `${m[0]}${m[1]} ${f(...m.slice(2)).toFixed(4)}`).join(", ");
// Lúc nghỉ là nét gốc (cy); lúc động là một nét dài gấp rưỡi (dòng ngắn gấp 3,6), vẽ bao nhiêu thì dài bấy nhiêu, nên chữ dài ra, ngắn lại mà nét vẫn đủ dày, đầu vẫn tròn.
const DONG = [["c1", 8.3333, 8, 7.6667, 1.5], ["c2", 12.3333, 3.3333, 3, 3.6]];
/** Hai dòng chữ trên tờ: mỗi dòng một bảng mốc [lúc, đường cong, dời ngang, dài thêm (âm là ngắn lại)]. */
export const chuTrang = (dur, ...bang) => ({
  cy: { o: "8 8", up: "than", op: `0L 1, 1L 0, ${dur - 1.4}L 0, ${dur - 0.7}L 1` },
  ...Object.fromEntries(DONG.map(([n, y, dai, , k], i) => [n, { o: `8 ${y}`, up: "than", tx: ghi(bang[i], (x) => x), d: ghi([[0, "L", 0, 0], ...bang[i]], (x, e) => 1 - (dai + e) / (dai * k)), op: `0L 0, 1L 1, ${dur - 1.4}L 1, ${dur - 0.7}L 0` }])),
});
/** Bốn style; vach: nét khoét trong đĩa dấu (bộ phận nằm trong mặt nạ, đi theo đĩa "dia"). */
export const veTrang = (vach) => {
  const chu = (f, x, j) => DONG.map((m) => f("cy", `M${x} ${m[1]}h${m[j]}`) + f(m[0], `M${x} ${m[1]}h${(m[j] * m[4]).toFixed(3)}`, AN)).join("");
  const nChu = (x, j) => chu((p, d, t) => net(p, d, 1, t), x, j), dia = (c) => khoet(vach, mang("dia", tron(5.3333), c), "d");
  // Khoảng hở 1,5 đi theo đĩa; góc khuyết của tờ (nhỏ hơn 0,1) đi theo tờ, để lúc đĩa thu lại góc tờ không mọc ra.
  const HO = den("dia", tron(7.3333)) + den("than", tron(7.2));
  return {
    outline: net("than", VIEN) + nChu(8, 2) + dia(2),
    "outline-duo": khoet(HO, mang("than", NEN, 2, 'opacity=".3"'), "n") + net("than", VIEN) + nChu(8, 2) + dia(1),
    fill: khoet(HO + chu((p, d, t) => netDen(p, d, 2, t), 7, 3), mang("than", KHOI), "f") + dia(2),
    "fill-duo": khoet(HO, mang("than", KHOI, 2, 'opacity=".4"'), "f") + nChu(7, 3) + dia(1),
  };
};
const DUR = 860, T = 300, H = -0.16;
export default {
  y: "Đĩa dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng hất tờ văn bản ngả ra sau, dòng chữ trên rồi dòng chữ dưới chạy dài thêm ra, rồi tờ giấy đứng thẳng lại",
  spec: spec(DUR, {
    dia: { o: "18.6667 17.3333", s: `150O .84, 185L .84, ${T}F 1.02, 415O 1.11, 460L 1.11, 620G .97, 750G 1`, tx: `2L ${H}, 150O .5333, 185L .5333, ${T}F -.4, 415O -.8, 460L -.6667, 620G ${H}, ${DUR - 1.4}L ${H}, ${DUR - 0.7}L 0`, ty: `150O .6667, 185L .6667, ${T}F .1333, 415O 0, 460L 0, 620G .1333, 750G 0` },
    cong: { o: "18.6667 17.3333", up: "dia", deu: 90, r: "150O -30, 185L -30, 430S 97, 610G 88.5, 740G 90" },
    than: { o: "12 21.3333", r: `${T}L 0, ${T + 135}O -5.5, ${T + 175}L -5.5, 650G 1.1, 785G 0`, tx: `${T}L 0, ${T + 135}O -.5067, ${T + 175}L -.5067, 650G .1333, 785G 0`, ty: `${T}L 0, ${T + 135}O -.5333, ${T + 175}L -.5333, 650G 0` },
    // Dòng dưới sát đĩa nên không dài thêm được nhiều: bị xô ngắn lại lúc đĩa hất rồi mới chạy dài ra, để nhìn thấy ở cỡ nhỏ.
    ...chuTrang(DUR, [[T, "L", 0, 0], [T + 140, "O", 0, 1.3333], [T + 185, "L", 0, 1.3333], [660, "G", 0, -0.3333], [785, "G", 0, 0]], [[T, "L", 0, 0], [T + 70, "O", 0, -1.2], [T + 205, "S", 0, 0.9333], [T + 235, "L", 0, 0.9333], [700, "G", 0, -0.3333], [810, "G", 0, 0]]),
  }, { tron: true }),
  ve: veTrang('<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="M18.6667 15V19.6667M16.3333 17.3333H21"/>'),
};
