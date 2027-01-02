import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
const HOP = "M9.7256 20.3333H5a1.3333 1.3333 0 0 1-1.3333-1.3333V11.6667a1.3333 1.3333 0 0 1 1.3333-1.3333H19a1.3333 1.3333 0 0 1 1.3333 1.3333V14.1517";
const NEN = "M10.6667 19.6667C10.6667 18.0124 12.0131 16.6667 13.6667 16.6667H14V16.3333C14 14.6791 15.3464 13.3333 17 13.3333 18.0557 13.3333 18.9863 13.8819 19.5211 14.7089 19.824 15.1773 20.3333 14.2901 20.3333 14.2901V10.3333H3.6667V20.3333H10.6271C10.6271 20.3333 10.7077 20.2421 10.6979 20.1875 10.6683 20.0236 10.6667 19.8391 10.6667 19.6667Z";
const HOPT = "M10.6667 19.6667C10.6667 18.0124 12.0125 16.6667 13.6667 16.6667H14V16.3333C14 14.6791 15.3459 13.3333 17 13.3333 18.6544 13.3333 20 14.6791 20 16.3333V16.6667H20.3333C20.6859 16.6667 21.0192 16.7389 21.3333 16.8509V11.6667C21.3333 10.3803 20.2864 9.3333 19 9.3333H5C3.7136 9.3333 2.6667 10.3803 2.6667 11.6667V19C2.6667 20.2864 3.7136 21.3333 5 21.3333H11.1745C10.8544 20.8561 10.6667 20.2832 10.6667 19.6667Z";
const BONG = "M19 9.3333H5A2.3333 2.3333 0 0 0 2.6667 11.6667V21.3333H21.3333V11.6667A2.3333 2.3333 0 0 0 19 9.3333Z";
const CONG = "M17 16.3333V23M20.3333 19.6667H13.6667", HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="5.7333" stroke-linecap="round" stroke-linejoin="round" d="${CONG}"/>`;
// Mỗi vạch mới là một nét dài bằng vạch dưới, d giấu bớt phần đuôi, tx kéo lại cho luôn nằm giữa: dài bao nhiêu cũng một nét, đầu tròn đều.
const DAI = 12.6667;
/** Vạch dài dần quanh giữa: mốc "ms+đường cong độ dài". */
export const daiGiua = (moc) => { const p = moc.split(",").map((m) => m.trim().split(" ")); return { d: p.map(([t, v]) => `${t} ${(1 - v / DAI).toFixed(4)}`).join(", "), tx: p.map(([t, v]) => `${t} ${+((DAI - v) / 2).toFixed(4)}`).join(", ") }; };
const VD = "M5.6667 6.3333H18.3333", vach = (c) => net("moi2", VD, c, AN) + net("moi1", VD, c, AN) + net("tren", VD, c, AN) + net("trenn", "M7.6667 2.3333H16.3333", c) + net("duoi", VD, c);
/** Hai nhịp đếm: a b là lúc bắt đầu, lúc xong của nhịp; cao: chỗ vạch mới hiện ra; lun: hộp lún tới đâu thì vạch chui tới đó. */
export const dem = (dur, [[a, b], [c, e]], cao = 0, lun = 0.6) => ({
  duoi: { o: "12 6.3333", ty: `${a}L 0, ${b}S ${4 + lun}, ${b + 3}L ${4 + lun}, ${b + 4}L 0`, op: `0L 1, ${b}L 1, ${b + 1}L 0, ${dur - 1}L 0, ${dur}L 1` },
  trenn: { o: "12 2.3333", op: `0L 1, 1L 0, ${dur - 1}L 0, ${dur}L 1` },
  tren: { o: "12 6.3333", ty: `0L -4, ${a}L -4, ${b}S 0, ${c}L 0, ${e}S ${4 + lun}`, ...daiGiua(`0L 8.6667, ${a}L 8.6667, ${b}S 12.6667`), op: `0L 0, 1L 1, ${e}L 1, ${e + 1}L 0` },
  moi1: { o: "12 6.3333", ty: `0L ${-4 + cao}, ${a + 75}L ${-4 + cao}, ${b + 60}S -4, ${c}L -4, ${e}S 0, ${e + 70}O .3, ${e + 200}G 0`, ...daiGiua(`0L .3, ${a + 75}L .3, ${b + 60}S 8.6667, ${c}L 8.6667, ${e}S 12.6667`), op: `0L 0, ${a + 74}L 0, ${a + 75}L 1, ${dur - 1}L 1, ${dur}L 0` },
  moi2: { o: "12 6.3333", ty: `0L ${-4 + cao}, ${c + 75}L ${-4 + cao}, ${e + 60}S -4`, ...daiGiua(`0L .3, ${c + 75}L .3, ${e + 60}S 8.6667, ${e + 110}O 9.4, ${e + 230}G 8.6667`), op: `0L 0, ${c + 74}L 0, ${c + 75}L 1, ${dur - 1}L 1, ${dur}L 0` },
});
export default {
  y: "Máy đếm tiền: dấu cộng nhấc lên giã xuống hai nhịp như nút bấm, mỗi nhịp vạch dưới chui tọt vào hộp, vạch trên tụt xuống nở ra thế chỗ, vạch mới mọc ra từ giữa, hộp lún rồi no căng và xẹp về",
  spec: spec(950, {
    ...dem(950, [[215, 340], [455, 580]]),
    hop: { o: "12 20.3333", sy: "300L 1, 350O .9, 440G 1, 540L 1, 590O .86, 700S 1.05, 840G 1", sx: "540L 1, 590O 1.01, 700S 1.05, 840G 1" },
    cong: { o: "17 23", ty: "1L -.1, 140S -1.7, 215F -.15, 300L -.15, 390S -1.7, 455F -.15, 900L -.15, 948L -.15, 950L 0", sy: "150L 1, 225F .8, 320G 1, 395L 1, 465F .8, 570G 1", sx: "150L 1, 225F 1.06, 320G 1, 395L 1, 465F 1.06, 570G 1" },
  }, { tron: true }),
  ve: {
    outline: vach(1) + net("hop", HOP) + net("cong", CONG, 2),
    "outline-duo": khoet(HO, mang("hop", NEN, 2, 'opacity=".3"')) + vach(1) + net("hop", HOP) + net("cong", CONG),
    fill: khoet(den("hop", BONG), vach(2), "v") + khoet(HO, mang("hop", HOPT)) + net("cong", CONG, 2),
    "fill-duo": khoet(den("hop", BONG), vach(1), "v") + khoet(HO, mang("hop", HOPT, 2, 'opacity=".4"')) + net("cong", CONG),
  },
};
