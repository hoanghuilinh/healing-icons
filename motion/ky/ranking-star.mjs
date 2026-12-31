import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const SAO = "M15.7013 2.6587C15.6227 2.4173 15.4147 2.2413 15.164 2.2053L13.392 1.948 12.5986.3427C12.3746-.1133 11.6266-.1133 11.404.3427L10.6106 1.948 8.8373 2.2053C8.5866 2.2413 8.3773 2.4173 8.3 2.6587 8.2213 2.9 8.2866 3.164 8.4693 3.3413L9.752 4.592 9.448 6.3573C9.4053 6.608 9.508 6.86 9.7133 7.0093 9.8293 7.0933 9.9666 7.1373 10.1053 7.1373 10.212 7.1373 10.3173 7.112 10.4146 7.06L12 6.2267 13.584 7.06C13.808 7.1787 14.08 7.1587 14.2853 7.0093 14.4907 6.86 14.5933 6.6067 14.5507 6.3573L14.2467 4.592 15.5293 3.3413C15.712 3.164 15.7773 2.8987 15.6987 2.6587H15.7013Z";
// Mỗi bục: nóc trượt lên xuống, hai vách và ruột co dọc theo từ chân, chân đứng yên trên một đường (vách dừng trên đường chân 0,43 để lúc vươn cao đầu nét không thò xuống dưới). Nóc và vách rời nhau nên nét không dày mỏng.
const BUC = {
  t: { noc: "M9 15.6667H4.3333C3.5973 15.6667 3 16.264 3 17", vach: [["M3 17V19", 19, 2], ["M9 15.6667V19.9", 20.3333, 4.6667]], chan: "M3 19C3 19.736 3.5973 20.3333 4.3333 20.3333H9", ruot: "M4.3333 15.6667H9V20.3333H4.3333C3.5973 20.3333 3 19.736 3 19V17C3 16.264 3.5973 15.6667 4.3333 15.6667Z", cao: 4.6667 },
  p: { noc: "M15 13.6667H19.6667C20.4027 13.6667 21 14.264 21 15", vach: [["M21 15V19", 19, 4], ["M15 13.6667V19.9", 20.3333, 6.6667]], chan: "M15 20.3333H19.6667C20.4027 20.3333 21 19.736 21 19", ruot: "M15 13.6667H19.6667C20.4027 13.6667 21 14.264 21 15V19C21 19.736 20.4027 20.3333 19.6667 20.3333H15V13.6667Z", cao: 6.6667 },
  g: { noc: "M9 11.6667C9 10.9307 9.5973 10.3333 10.3333 10.3333H13.6667C14.4027 10.3333 15 10.9307 15 11.6667", vach: [["M9 11.6667V19.9M15 11.6667V19.9", 20.3333, 8.6667]], chan: "M9 20.3333H15", ruot: "M10.3333 10.3333H13.6667C14.4027 10.3333 15 10.9307 15 11.6667V20.3333H9V11.6667C9 10.9307 9.5973 10.3333 10.3333 10.3333Z", cao: 10 },
};
const doi = (s, cao) => s.split(",").map((x) => x.replace(/(-?[\d.]+)\s*$/, (v) => +(1 - v / cao).toFixed(4))).join(", ");
/** Bục trồi sụt: m = { t, p, g } là quãng nóc bục trái, phải, giữa đi (dương là lún xuống). */
export const buc = (m) => Object.fromEntries(Object.entries(m).flatMap(([k, s]) => [
  [k + "noc", { o: "12 20.3333", ty: s }], [k + "ruot", { o: "12 20.3333", sy: doi(s, BUC[k].cao) }],
  ...BUC[k].vach.map(([, y, cao], i) => [k + "vach" + i, { o: `12 ${y}`, sy: doi(s, cao) }]),
]));
const vien = (k, ve = net) => ve(k + "noc", BUC[k].noc) + BUC[k].vach.map(([d], i) => ve(k + "vach" + i, d)).join("") + ve("chan", BUC[k].chan);
const dac = (k, c) => vien(k, (n, d) => net(n, d, c)) + mang(k + "ruot", BUC[k].ruot, c);
export default {
  y: "Ba bục lún xuống, bục trái, bục phải rồi bục giữa trồi lên lần lượt, bục giữa hất ngôi sao tung lên xoay một cánh, sao rơi xuống được bục giữa lún đỡ rồi cùng nâng về chỗ",
  spec: spec(1000, {
    ...buc({ t: "150G 1.5, 180L 1.5, 300O -.7, 450G .15, 560G 0", p: "165G 2.2, 235L 2.2, 365O -.5, 520G .15, 630G 0", g: "180G 2.7, 285L 2.7, 425O -.7, 520G -.5, 640G .15, 700O 1.5, 840G -.2, 940G 0" }),
    sao: { o: "12 3.87", deu: 72, ty: "180G 3.7, 280L 3.7, 435O .12, 510L .12, 640F 1.2, 700O 2, 850G .12, 998L .12, 1000L 0", r: "280L 0, 640S 72", s: "180G 1, 280L 1, 420S .97, 560S .97, 650S 1" },
  }, { tron: true }),
  ve: {
    outline: vien("t") + vien("p") + vien("g") + mang("sao", SAO, 2),
    "outline-duo": mang("gruot", BUC.g.ruot, 2, 'opacity=".3"') + vien("t") + vien("p") + vien("g") + mang("sao", SAO),
    fill: vien("t") + vien("p") + dac("g", 1) + mang("sao", SAO, 2),
    "fill-duo": mo(0.4, dac("g", 2)) + khoet(vien("g", (n, d) => netDen(n, d)) + den("gruot", BUC.g.ruot), dac("t", 1) + dac("p", 1)) + mang("sao", SAO),
  },
};
