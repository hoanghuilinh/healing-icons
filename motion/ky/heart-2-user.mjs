import { spec, mang, khoet, den } from "./_dung.mjs";
import { TIM2, timTheo, veTim } from "./heart-2-lock.mjs";
const YEN = "m21.3165 10.6068c.3761-.9733.4667-2.0761.1716-3.1989-.2413-.9173-.7667-1.7601-1.48-2.3864-2.6733-2.3441-6.5773-1.4-8.0093 1.5492-.228-.4707-.528-.9027-.888-1.2825-1.9347-2.0375-5.156-2.1215-7.1933-.1856-2.0373 1.9349-2.12 5.1559-.1853 7.1933l6.7739 7.0384";
const dau = (x) => `M${x} 16C${x + 1.1046} 16 ${x + 2} 15.1046 ${x + 2} 14C${x + 2} 12.8954 ${x + 1.1046} 12 ${x} 12C${x - 1.1046} 12 ${x - 2} 12.8954 ${x - 2} 14C${x - 2} 15.1046 ${x - 1.1046} 16 ${x} 16Z`;
const DAU = dau(17.6667), VAI = "M20.4681 22.6667H14.8653C14.323 22.6667 13.8113 22.4018 13.4956 21.9578C13.1857 21.521 13.1049 20.961 13.2795 20.4605C13.9306 18.5908 15.6935 17.3336 17.6668 17.3336C19.6401 17.3336 21.4031 18.5908 22.0548 20.4612C22.2287 20.9612 22.1479 21.5211 21.838 21.958C21.5223 22.402 21.0105 22.6667 20.4681 22.6667Z";
// Fill Duo gốc vẽ người lệch sang phải 0,3333.
const DAUD = dau(18), VAID = "M20.8015 22.6667H15.1987C14.6564 22.6667 14.1447 22.4017 13.8289 21.9577C13.5191 21.5209 13.4383 20.9609 13.6128 20.4604C14.2639 18.5907 16.0268 17.3335 18.0001 17.3335C19.9735 17.3335 21.7364 18.5907 22.3881 20.4611C22.562 20.9611 22.4812 21.5209 22.1713 21.9579C21.8556 22.4019 21.3437 22.6667 20.8015 22.6667Z";
// Khe 1,2 đi theo đầu, như folder-user: lúc cúi, vai khuyết ra theo đầu nên hai mảng không dính thành khối.
const hinh = (s) => (s === "fill-duo" ? [DAUD, VAID, "M14.8 14a3.2 3.2 0 0 0 6.4 0z"] : [DAU, VAI, "M14.4667 14a3.2 3.2 0 0 0 6.4 0z"]);
const nguoi = (c, s) => { const [d, v, q] = hinh(s); return khoet(den("dau", q), mang("vai", v, c), "v") + mang("dau", d, c); };
const ho = (s) => hinh(s).slice(0, 2).map((d, i) => den(i ? "vai" : "dau", d, 'stroke="#000" stroke-width="4" stroke-linejoin="round"')).join("");
/** Người và quả tim ôm lấy, bản trong khung và bản tự do dùng chung. */
export const omTim = (dur, tim, d, v) => timTheo(dur, TIM2, { tim, bp: { dau: { o: "17.6667 14", ...d }, vai: { o: "17.6667 22.6667", ...v } }, dau: [["dau", DAU], ["vai", VAI]], nghi: [[21.3165, 10.6068], [10.5059, 19.3336]], khe: 3.1 });
const DUR = 920;
export default {
  y: "Người rụt vai cúi đầu, tim nhún thấp xuống theo, người ngẩng phắt lên thì tim nở cao ra vòng qua đầu và nghiêng về phía người ấp lấy, siết nhẹ một nhịp rồi buông về chỗ",
  spec: spec(DUR, omTim(DUR,
    { sx: "175O .96, 230L .96, 415O 1, 500G .97, 600G .995, 760G 1", sy: "175O .91, 230L .91, 415O 1.1, 500G 1.01, 600G 1.07, 790G .99, 880G 1", r: "175O -4, 230L -4, 415O 6, 600L 6, 790G -.8, 880G 0", tx: "230L 0, 415O -.7, 600L -.7, 790G 0" },
    { ty: "175O 1.4667, 220L 1.4667, 385G -1.3, 590L -1.3, 770G .16, 870G 0", tx: "175O .3, 220L .3, 385G -.3, 590L -.3, 770G 0" },
    { sy: "175O 1.04, 220L 1.04, 385G .86, 590L .86, 770G 1.02, 870G 1", sx: "175O .95, 220L .95, 385G 1.04, 590L 1.04, 770G 1" },
  ), { tron: true }),
  ve: veTim(TIM2, { yen: YEN, ho }, nguoi),
};
