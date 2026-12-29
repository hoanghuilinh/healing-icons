import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho họ text-*: tờ văn bản ("than"), hai dòng chữ đi theo tờ, đĩa dấu ("dia") tâm 14 13 bán kính 4.
const VIEN = "M15.25 6.876V4.25a2 2 0 0 0-2-2H4.75a2 2 0 0 0-2 2v9.5a2 2 0 0 0 2 2H8.3886", NEN = "M13.25 2.25H4.75a2 2 0 0 0-2 2v9.5a2 2 0 0 0 2 2h8.5a2 2 0 0 0 2-2V4.25a2 2 0 0 0-2-2Z", KHOI = "M13.25 1.5H4.75A2.75 2.75 0 0 0 2 4.25v9.5a2.75 2.75 0 0 0 2.75 2.75h8.5a2.75 2.75 0 0 0 2.75-2.75V4.25a2.75 2.75 0 0 0-2.75-2.75Z";
const tron = (r) => `M14 ${13 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const ghi = (moc, f) => moc.map((m) => `${m[0]}${m[1]} ${f(...m.slice(2)).toFixed(4)}`).join(", ");
// Lúc nghỉ là nét gốc (cy); lúc động là một nét dài gấp rưỡi (dòng ngắn gấp 3,6), vẽ bao nhiêu thì dài bấy nhiêu, nên chữ dài ra, ngắn lại mà nét vẫn đủ dày, đầu vẫn tròn.
const DONG = [["c1", 6.25, 6, 5.75, 1.5], ["c2", 9.25, 2.5, 2.25, 3.6]];
/** Hai dòng chữ trên tờ: mỗi dòng một bảng mốc [lúc, đường cong, dời ngang, dài thêm (âm là ngắn lại)]. */
export const chuTrang = (dur, ...bang) => ({
  cy: { o: "6 6", up: "than", op: `0L 1, 1L 0, ${dur - 1.4}L 0, ${dur - 0.7}L 1` },
  ...Object.fromEntries(DONG.map(([n, y, dai, , k], i) => [n, { o: `6 ${y}`, up: "than", tx: ghi(bang[i], (x) => x), d: ghi([[0, "L", 0, 0], ...bang[i]], (x, e) => 1 - (dai + e) / (dai * k)), op: `0L 0, 1L 1, ${dur - 1.4}L 1, ${dur - 0.7}L 0` }])),
});
/** Bốn style; vach: nét khoét trong đĩa dấu (bộ phận nằm trong mặt nạ, đi theo đĩa "dia"). */
export const veTrang = (vach) => {
  const chu = (f, x, j) => DONG.map((m) => f("cy", `M${x} ${m[1]}h${m[j]}`) + f(m[0], `M${x} ${m[1]}h${(m[j] * m[4]).toFixed(3)}`, AN)).join("");
  const nChu = (x, j) => chu((p, d, t) => net(p, d, 1, t), x, j), dia = (c) => khoet(vach, mang("dia", tron(4), c), "d");
  // Khoảng hở 1,5 đi theo đĩa; góc khuyết của tờ (nhỏ hơn 0,1) đi theo tờ, để lúc đĩa thu lại góc tờ không mọc ra.
  const HO = den("dia", tron(5.5)) + den("than", tron(5.4));
  return {
    outline: net("than", VIEN) + nChu(6, 2) + dia(2),
    "outline-duo": khoet(HO, mang("than", NEN, 2, 'opacity=".3"'), "n") + net("than", VIEN) + nChu(6, 2) + dia(1),
    fill: khoet(HO + chu((p, d, t) => netDen(p, d, 1.5, t), 5.25, 3), mang("than", KHOI), "f") + dia(2),
    "fill-duo": khoet(HO, mang("than", KHOI, 2, 'opacity=".4"'), "f") + nChu(5.25, 3) + dia(1),
  };
};
const DUR = 860, T = 300, H = -0.12;
export default {
  y: "Đĩa dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng hất tờ văn bản ngả ra sau, dòng chữ trên rồi dòng chữ dưới chạy dài thêm ra, rồi tờ giấy đứng thẳng lại",
  spec: spec(DUR, {
    dia: { o: "14 13", s: `150O .84, 185L .84, ${T}F 1.02, 415O 1.11, 460L 1.11, 620G .97, 750G 1`, tx: `2L ${H}, 150O .4, 185L .4, ${T}F -.3, 415O -.6, 460L -.5, 620G ${H}, ${DUR - 1.4}L ${H}, ${DUR - 0.7}L 0`, ty: `150O .5, 185L .5, ${T}F .1, 415O 0, 460L 0, 620G .1, 750G 0` },
    cong: { o: "14 13", up: "dia", deu: 90, r: "150O -30, 185L -30, 430S 97, 610G 88.5, 740G 90" },
    than: { o: "9 16", r: `${T}L 0, ${T + 135}O -5.5, ${T + 175}L -5.5, 650G 1.1, 785G 0`, tx: `${T}L 0, ${T + 135}O -.38, ${T + 175}L -.38, 650G .1, 785G 0`, ty: `${T}L 0, ${T + 135}O -.4, ${T + 175}L -.4, 650G 0` },
    // Dòng dưới sát đĩa nên không dài thêm được nhiều: bị xô ngắn lại lúc đĩa hất rồi mới chạy dài ra, để nhìn thấy ở cỡ nhỏ.
    ...chuTrang(DUR, [[T, "L", 0, 0], [T + 140, "O", 0, 1], [T + 185, "L", 0, 1], [660, "G", 0, -0.25], [785, "G", 0, 0]], [[T, "L", 0, 0], [T + 70, "O", 0, -0.9], [T + 205, "S", 0, 0.7], [T + 235, "L", 0, 0.7], [700, "G", 0, -0.25], [810, "G", 0, 0]]),
  }, { tron: true }),
  ve: veTrang('<path data-part="cong" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="M14 11.25V14.75M12.25 13H15.75"/>'),
};
