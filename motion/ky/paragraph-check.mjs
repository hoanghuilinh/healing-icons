import { spec, net, mo } from "./_dung.mjs";
const TICH = "M13.3333 17.216L15.4787 19.3613L20.008 13.472", DUR = 920;
// Mỗi dòng là một nét dài hơn lúc nghỉ; vẽ bao nhiêu thì dài bấy nhiêu nên nét luôn đủ dày, đầu luôn tròn. Lúc nghỉ hiện nét gốc.
const DONG = [["d1", 4.3333, 16.6667], ["d2", 9, 16.6667], ["d3", 13.6667, 5.3333], ["d4", 18.3333, 5.3333]], THEM = 2.1333;
const T = [[0, 285], [35, 335], [70, 375], [105, 410]];
// [lúc, đường cong, dài thêm]: rụt lại, chạy vụt ra quá đích, về; nét tích đóng xuống thì dội lại từ dòng dưới lên dòng trên.
const moc = (i) => { const dai = DONG[i][2], [a, b] = T[i], ngan = dai > 6.6667 ? -4 : -1.6, qua = i === 3 ? 1.2 : 0.9333, h = 500 + (3 - i) * 22; return [[a, "L", 0], [a + 130, "O", ngan], [b - 95, "L", ngan], [b, "F", qua * 0.6], [b + 35, "O", qua], [h, "G", 0.2667], [h + 85, "O", dai > 6.6667 ? -2.1333 : -1.4667], [h + 215, "G", 0.2667], [Math.min(h + 310, 900), "G", 0]]; };
const op = { yen: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1`, dong: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` };
const dong = (c) => DONG.map(([n, y, dai]) => net("yen", `M3.6667 ${y}h${dai}`, c) + net(n, `M3.6667 ${y}h${dai + THEM}`, c, 'data-an="" opacity="0"')).join("");
export default {
  y: "Các dòng chữ rụt về lề rồi chạy vụt ra lần lượt từ trên xuống, dòng cuối đà quá tay đẩy nét tích quất dài ra, nét tích đóng thì các dòng dội lại từ dưới lên",
  spec: spec(DUR, {
    yen: { o: "12 12", op: op.yen },
    ...Object.fromEntries(DONG.map(([n, y, dai], i) => [n, { o: `3.6667 ${y}`, op: op.dong, d: `0L ${(THEM / (dai + THEM)).toFixed(4)}, ` + moc(i).map(([t, e, v]) => `${t}${e} ${((THEM - v) / (dai + THEM)).toFixed(4)}`).join(", ") }])),
    tich: { o: "15.4787 19.3613", d: "250L 0, 370O .17, 415L .17, 510F 0", r: "250L 0, 370O -16, 415L -16, 510F 3, 580O 7, 715G -1.5, 850G 0", s: "250L 1, 370O .9, 415L .9, 510F 1.08, 580O 1.17, 605L 1.17, 740G .97, 860G 1", tx: "405L 0, 580O .3333, 605L .3333, 740G 0", ty: "405L 0, 510F .4, 580O 0" },
  }, { tron: true }),
  ve: { outline: dong(1) + net("tich", TICH, 2), "outline-duo": dong(1) + net("tich", TICH), fill: dong(1) + net("tich", TICH, 2), "fill-duo": mo(0.4, dong(2)) + net("tich", TICH) },
};
