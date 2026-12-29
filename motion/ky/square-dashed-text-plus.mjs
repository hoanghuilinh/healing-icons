import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
// Dùng chung cho họ square-dashed-text-*: khung nét đứt (ba góc), hai dòng chữ, đĩa dấu.
const TT = "M2.75 6.75V4.75a2 2 0 0 1 2-2H6.75", TP = "M11.25 2.75H13.25a2 2 0 0 1 2 2V6.75", DT = "M6.75 15.25H4.75a2 2 0 0 1-2-2V11.25";
const NEN = "M4.75 3h8.5a1.75 1.75 0 0 1 1.75 1.75v8.5a1.75 1.75 0 0 1-1.75 1.75h-8.5a1.75 1.75 0 0 1-1.75-1.75v-8.5a1.75 1.75 0 0 1 1.75-1.75z";
const tron = (r) => `M13.25 ${13.25 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const ghi = (moc, f) => moc.map((m) => `${m[0]}${m[1]} ${f(...m.slice(2)).toFixed(4)}`).join(", ");
/** Khung nở ra, siết vào: mỗi mốc là [lúc, đường cong, cạnh trái dời, cạnh trên dời, cạnh phải dời, cạnh dưới dời]. Mỗi góc trượt nguyên dáng theo hai cạnh của nó nên nét không đổi độ dày; nền nhạt giãn theo đúng bốn cạnh. */
export const khungNo = (moc) => ({
  tt: { o: "9 9", tx: ghi(moc, (l) => l), ty: ghi(moc, (l, t) => t) },
  tp: { o: "9 9", tx: ghi(moc, (l, t, r) => r), ty: ghi(moc, (l, t) => t) },
  dt: { o: "9 9", tx: ghi(moc, (l) => l), ty: ghi(moc, (l, t, r, b) => b) },
  nen: { o: "3 3", tx: ghi(moc, (l) => l), ty: ghi(moc, (l, t) => t), sx: ghi(moc, (l, t, r) => 1 + (r - l) / 12), sy: ghi(moc, (l, t, r, b) => 1 + (b - t) / 12) },
});
// Lúc nghỉ là nét gốc (cy); lúc động là một nét dài 9 vẽ bao nhiêu thì dài bấy nhiêu, nên dòng chữ dài ra, ngắn lại mà nét vẫn đủ dày, đầu vẫn tròn.
const DAI = 9, DONG = [["c1", 6.25, 6], ["c2", 9.25, 2.5]];
/** Hai dòng chữ: mỗi dòng một bảng mốc [lúc, đường cong, dời ngang, dời dọc, dài thêm (âm là ngắn lại)]. */
export const chuChay = (dur, ...bang) => ({
  cy: { o: "6 6", op: `0L 1, 1L 0, ${dur - 1.4}L 0, ${dur - 0.7}L 1` },
  ...Object.fromEntries(DONG.map(([n, y, dai], i) => [n, { o: `6 ${y}`, tx: ghi(bang[i], (x) => x), ty: ghi(bang[i], (x, v) => v), d: ghi([[0, "L", 0, 0, 0], ...bang[i]], (x, v, e) => 1 - (dai + e) / DAI), op: `0L 0, 1L 1, ${dur - 1.4}L 1, ${dur - 0.7}L 0` }])),
});
/** Bốn style; vach: nét khoét trong đĩa dấu (bộ phận nằm trong mặt nạ, đi theo đĩa "dia"). */
export const veKhung = (vach) => {
  const goc = (c, them = "") => net("tt", TT, c, them) + net("tp", TP, c, them) + net("dt", DT, c, them);
  const chu = DONG.map(([n, y, dai]) => net("cy", `M6 ${y}h${dai}`) + net(n, `M6 ${y}h${DAI}`, 1, AN)).join("");
  const dia = (c) => khoet(vach, mang("dia", tron(4), c), "d");
  return {
    outline: goc(1) + chu + dia(2),
    "outline-duo": khoet(den("dia", tron(5.5)), mang("nen", NEN, 2, 'opacity=".3"'), "n") + goc(1) + chu + dia(1),
    fill: goc(1) + chu + dia(2),
    "fill-duo": goc(2, 'opacity=".4"') + chu + dia(1),
  };
};
const DUR = 860, T = 300;
export default {
  y: "Đĩa dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng đẩy bốn cạnh khung nét đứt nở ra, hai dòng chữ lần lượt dài thêm, rồi khung siết về vừa khít",
  spec: spec(DUR, {
    dia: { o: "13.25 13.25", s: `150O .84, 185L .84, ${T}F 1.02, 415O 1.13, 460L 1.13, 620G .97, 750G 1`, tx: `150O .5, 185L .5, ${T}F -.1, 415O -.55, 460L -.55, 620G .1, 750G 0`, ty: `150O .5, 185L .5, ${T}F -.1, 415O -.55, 460L -.55, 620G .1, 750G 0` },
    cong: { o: "13.25 13.25", up: "dia", deu: 90, r: "150O -30, 185L -30, 430S 97, 610G 88.5, 740G 90" },
    ...khungNo([[T, "L", 0, 0, 0, 0], [T + 130, "O", -1, -1, 1, 1], [T + 170, "L", -1, -1, 1, 1], [645, "G", 0.22, 0.22, -0.22, -0.22], [775, "G", 0, 0, 0, 0]]),
    ...chuChay(DUR, [[T, "L", 0, 0, 0], [T + 140, "O", -0.6, -0.6, 2.2], [T + 185, "L", -0.6, -0.6, 2.2], [660, "G", 0.1, 0.1, -0.3], [785, "G", 0, 0, 0]], [[T, "L", 0, 0, 0], [T + 130, "O", -0.8, -0.8, 0.3], [T + 180, "L", -0.8, -0.8, 0.5], [570, "G", -0.3, -0.3, 1.3], [690, "G", 0, 0, -0.2], [790, "G", 0, 0, 0]]),
  }, { tron: true }),
  ve: veKhung('<path data-part="cong" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="M13.25 11.5V15M11.5 13.25H15"/>'),
};
