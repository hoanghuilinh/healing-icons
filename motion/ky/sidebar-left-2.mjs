import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { VO, KHOI } from "./layout-move-to-bottom.mjs";
// Ngăn rời đổ quanh góc dưới phải của nó, chỉ dời và xoay nên không cần vẽ lại dáng nào.
const NGAN = "M6.3333 7.6667H10.3333V16.3333H6.3333Z", DAC = "M10.3333 17.3333H6.3333C5.7812 17.3333 5.3333 16.8854 5.3333 16.3333V7.6667C5.3333 7.1146 5.7812 6.6667 6.3333 6.6667H10.3333C10.8854 6.6667 11.3333 7.1146 11.3333 7.6667V16.3333C11.3333 16.8854 10.8854 17.3333 10.3333 17.3333Z";
const DACD = "M9.6668 6H5.6668C5.1145 6 4.6668 6.4477 4.6668 7V17C4.6668 17.5523 5.1145 18 5.6668 18H9.6668C10.2191 18 10.6668 17.5523 10.6668 17V7C10.6668 6.4477 10.2191 6 9.6668 6Z";
/** Mốc đổ nhanh dần đều từ góc a lúc t0 tới góc b lúc t1 (bình phương thời gian). */
export const doNhanh = (t0, t1, a, b) => Array.from({ length: 10 }, (_, i) => `${Math.round(t0 + ((t1 - t0) * (i + 1)) / 10)}L ${+(a + (b - a) * ((i + 1) / 10) ** 2).toFixed(2)}`).join(", ");
/** ngan: mốc của ngăn (r dương là đổ sang phải, 90 là nằm ngang); hop: mốc cả hộp, tâm `o`. */
export const doRap = (dur, { ngan, hop: { o = "12 12", ...hop } }) => ({
  spec: spec(dur, { hop: { o, ...hop }, ngan: { o: "10.3333 16.3333", up: "hop", ...ngan } }, { tron: true }),
  ve: {
    outline: net("hop", VO) + net("ngan", NGAN, 2), "outline-duo": mo(0.3, khoet(den("ngan", NGAN), mang("hop", VO, 2))) + net("hop", VO) + net("ngan", NGAN),
    fill: net("hop", VO) + mang("ngan", DAC, 2), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + mang("ngan", DACD),
  },
});
export default {
  y: "Bị xô ngã rồi bật dậy: ngăn cao đứng trong hộp ngả ra sau, rồi đổ rạp sang phải nằm dài trên sàn, nẩy lên một cái làm hộp giật, hộp nhún nẩy hất nó bật phắt dậy về đúng chỗ, lảo đảo một chút rồi đứng yên",
  ...doRap(940, {
    ngan: { r: `130S -7, 150L -7, ${doNhanh(150, 365, -7, 90)}, 430O 79, 495F 90, 540L 90, 725S -6, 800S 2, 890S 0`, tx: "155L 0, 365S -.55, 540L -.55, 725S 0", ty: "155L 0, 365F .9, 540L .9, 720S 0" },
    hop: { ty: "362L 0, 400O 1, 480S 0, 515L 0, 565S -.6, 660F 0", tx: "362L 0, 405O .7, 560L .7, 725S -.5, 850S 0" },
  }),
};
