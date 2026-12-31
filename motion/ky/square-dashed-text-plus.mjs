import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
// Dùng chung cho họ square-dashed-text-*: khung nét đứt (ba góc), hai dòng chữ, đĩa dấu.
const TT = "M3.6667 9V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667H9", TP = "M15 3.6667H17.6667a2.6667 2.6667 0 0 1 2.6667 2.6667V9", DT = "M9 20.3333H6.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V15";
const NEN = "M6.3333 4h11.3333a2.3333 2.3333 0 0 1 2.3333 2.3333v11.3333a2.3333 2.3333 0 0 1-2.3333 2.3333h-11.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-11.3333a2.3333 2.3333 0 0 1 2.3333-2.3333z";
const tron = (r) => `M17.6667 ${17.6667 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const ghi = (moc, f) => moc.map((m) => `${m[0]}${m[1]} ${f(...m.slice(2)).toFixed(4)}`).join(", ");
/** Khung nở ra, siết vào: mỗi mốc là [lúc, đường cong, cạnh trái dời, cạnh trên dời, cạnh phải dời, cạnh dưới dời]. Mỗi góc trượt nguyên dáng theo hai cạnh của nó nên nét không đổi độ dày; nền nhạt giãn theo đúng bốn cạnh. */
export const khungNo = (moc) => ({
  tt: { o: "12 12", tx: ghi(moc, (l) => l), ty: ghi(moc, (l, t) => t) },
  tp: { o: "12 12", tx: ghi(moc, (l, t, r) => r), ty: ghi(moc, (l, t) => t) },
  dt: { o: "12 12", tx: ghi(moc, (l) => l), ty: ghi(moc, (l, t, r, b) => b) },
  nen: { o: "4 4", tx: ghi(moc, (l) => l), ty: ghi(moc, (l, t) => t), sx: ghi(moc, (l, t, r) => 1 + (r - l) / 16), sy: ghi(moc, (l, t, r, b) => 1 + (b - t) / 16) },
});
// Lúc nghỉ là nét gốc (cy); lúc động là một nét dài 9 vẽ bao nhiêu thì dài bấy nhiêu, nên dòng chữ dài ra, ngắn lại mà nét vẫn đủ dày, đầu vẫn tròn.
const DAI = 12, DONG = [["c1", 8.3333, 8], ["c2", 12.3333, 3.3333]];
/** Hai dòng chữ: mỗi dòng một bảng mốc [lúc, đường cong, dời ngang, dời dọc, dài thêm (âm là ngắn lại)]. */
export const chuChay = (dur, ...bang) => ({
  cy: { o: "8 8", op: `0L 1, 1L 0, ${dur - 1.4}L 0, ${dur - 0.7}L 1` },
  ...Object.fromEntries(DONG.map(([n, y, dai], i) => [n, { o: `8 ${y}`, tx: ghi(bang[i], (x) => x), ty: ghi(bang[i], (x, v) => v), d: ghi([[0, "L", 0, 0, 0], ...bang[i]], (x, v, e) => 1 - (dai + e) / DAI), op: `0L 0, 1L 1, ${dur - 1.4}L 1, ${dur - 0.7}L 0` }])),
});
/** Bốn style; vach: nét khoét trong đĩa dấu (bộ phận nằm trong mặt nạ, đi theo đĩa "dia"). */
export const veKhung = (vach) => {
  const goc = (c, them = "") => net("tt", TT, c, them) + net("tp", TP, c, them) + net("dt", DT, c, them);
  const chu = DONG.map(([n, y, dai]) => net("cy", `M8 ${y}h${dai}`) + net(n, `M8 ${y}h${DAI}`, 1, AN)).join("");
  const dia = (c) => khoet(vach, mang("dia", tron(5.3333), c), "d");
  return {
    outline: goc(1) + chu + dia(2),
    "outline-duo": khoet(den("dia", tron(7.3333)), mang("nen", NEN, 2, 'opacity=".3"'), "n") + goc(1) + chu + dia(1),
    fill: goc(1) + chu + dia(2),
    "fill-duo": goc(2, 'opacity=".4"') + chu + dia(1),
  };
};
const DUR = 860, T = 300;
export default {
  y: "Đĩa dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng đẩy bốn cạnh khung nét đứt nở ra, hai dòng chữ lần lượt dài thêm, rồi khung siết về vừa khít",
  spec: spec(DUR, {
    dia: { o: "17.6667 17.6667", s: `150O .84, 185L .84, ${T}F 1.02, 415O 1.13, 460L 1.13, 620G .97, 750G 1`, tx: `150O .6667, 185L .6667, ${T}F -.1333, 415O -.7333, 460L -.7333, 620G .1333, 750G 0`, ty: `150O .6667, 185L .6667, ${T}F -.1333, 415O -.7333, 460L -.7333, 620G .1333, 750G 0` },
    cong: { o: "17.6667 17.6667", up: "dia", deu: 90, r: "150O -30, 185L -30, 430S 97, 610G 88.5, 740G 90" },
    ...khungNo([[T, "L", 0, 0, 0, 0], [T + 130, "O", -1.3333, -1.3333, 1.3333, 1.3333], [T + 170, "L", -1.3333, -1.3333, 1.3333, 1.3333], [645, "G", 0.2933, 0.2933, -0.2933, -0.2933], [775, "G", 0, 0, 0, 0]]),
    ...chuChay(DUR, [[T, "L", 0, 0, 0], [T + 140, "O", -0.8, -0.8, 2.9333], [T + 185, "L", -0.8, -0.8, 2.9333], [660, "G", 0.1333, 0.1333, -0.4], [785, "G", 0, 0, 0]], [[T, "L", 0, 0, 0], [T + 130, "O", -1.0667, -1.0667, 0.4], [T + 180, "L", -1.0667, -1.0667, 0.6667], [570, "G", -0.4, -0.4, 1.7333], [690, "G", 0, 0, -0.2667], [790, "G", 0, 0, 0]]),
  }, { tron: true }),
  ve: veKhung('<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="M17.6667 15.3333V20M15.3333 17.6667H20"/>'),
};
