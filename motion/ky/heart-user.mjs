import { spec, mang, khoet, den } from "./_dung.mjs";
import { timTheo, veTim } from "./heart-2-lock.mjs";
import { TIM1 } from "./heart-lock.mjs";
// Tim bị hích từ dưới phải nên xoay và phồng quanh giữa tim, không quanh mũi tim.
const TIM = { ...TIM1, mui: "10.5 13" };
const YEN = "m21.1831 10.4519c.0949-.5277.1503-1.0732.1503-1.64.0107-2.8265-2.272-5.1279-5.1027-5.1452-1.7027.0215-3.2853.8799-4.2307 2.2933-.9467-1.4147-2.528-2.2719-4.2307-2.2933-2.8307.0172-5.112 2.3187-5.1027 5.1452 0 5.6231 5.0484 9.3539 7.7192 10.9343";
const dau = (x) => `M${x} 16C${x + 1.1046} 16 ${x + 2} 15.1046 ${x + 2} 14C${x + 2} 12.8954 ${x + 1.1046} 12 ${x} 12C${x - 1.1046} 12 ${x - 2} 12.8954 ${x - 2} 14C${x - 2} 15.1046 ${x - 1.1046} 16 ${x} 16Z`;
const DAU = dau(17.6667), VAI = "M20.4681 22.6667H14.8653C14.323 22.6667 13.8113 22.4018 13.4956 21.9578C13.1857 21.521 13.1049 20.961 13.2795 20.4605C13.9306 18.5908 15.6935 17.3336 17.6668 17.3336C19.6401 17.3336 21.4031 18.5908 22.0548 20.4612C22.2287 20.9612 22.1479 21.5211 21.838 21.958C21.5223 22.402 21.0105 22.6667 20.4681 22.6667Z";
// Fill Duo gốc vẽ người lệch sang phải 0,3333.
const DAUD = dau(18), VAID = "M20.8015 22.6667H15.1987C14.6564 22.6667 14.1447 22.4017 13.8289 21.9577C13.5191 21.5209 13.4383 20.9609 13.6128 20.4604C14.2639 18.5907 16.0268 17.3335 18.0001 17.3335C19.9735 17.3335 21.7364 18.5907 22.3881 20.4611C22.562 20.9611 22.4812 21.5209 22.1713 21.9579C21.8556 22.4019 21.3437 22.6667 20.8015 22.6667Z";
// Khe 1,2 đi theo đầu, như folder-user: lúc cúi, vai khuyết ra theo đầu nên hai mảng không dính thành khối.
const hinh = (s) => (s === "fill-duo" ? [DAUD, VAID, "M14.8 14a3.2 3.2 0 0 0 6.4 0z"] : [DAU, VAI, "M14.4667 14a3.2 3.2 0 0 0 6.4 0z"]);
const nguoi = (c, s) => { const [d, v, q] = hinh(s); return khoet(den("dau", q), mang("vai", v, c), "v") + mang("dau", d, c); };
const ho = (s) => hinh(s).slice(0, 2).map((d, i) => den(i ? "vai" : "dau", d, 'stroke="#000" stroke-width="4" stroke-linejoin="round"')).join("");
/** Người nhảy hích quả tim, bản trong khung và bản tự do dùng chung. */
export const hichTim = (dur, tim, d, v) => timTheo(dur, TIM, { tim, bp: { dau: { o: "17.6667 14", ...d }, vai: { o: "17.6667 22.6667", ...v } }, dau: [["dau", DAU], ["vai", VAI]], nghi: [[21.1831, 10.4519], [10.3872, 19.7463]], khe: 3.1, chan: [undefined, 28.1] });
const DUR = 900, T = 222;
export default {
  y: "Người khuỵu xuống lấy đà rồi nhảy bật khỏi mặt đất, đầu hích vào sườn quả tim, tim bị xô ngả đi và đập mạnh một nhịp, người rơi xuống nhún chân, tim lắc về đập nhẹ thêm một nhịp rồi yên",
  spec: spec(DUR, hichTim(DUR,
    { r: `${T}L 0, ${T + 110}O -10, ${T + 145}L -10, ${T + 270}G 3, ${T + 400}G -1, ${T + 520}G 0`, tx: `${T}L 0, ${T + 90}O -.35, ${T + 145}L -.35, ${T + 270}G 0`, ty: `${T}L 0, ${T + 110}O -.6, ${T + 145}L -.6, ${T + 270}G .2, ${T + 400}G 0`,
      s: `${T}L 1, ${T + 50}O .93, ${T + 145}O 1.05, ${T + 255}G .96, ${T + 355}G 1.025, ${T + 470}G 1` },
    { ty: "150O 1.5, 195L 1.5, 325O -3, 375L -3, 480F .9, 610G -.15, 720G 0", tx: "195L 0, 310O .9, 375L .9, 480F 0" },
    { ty: "195L 0, 325O -2.6, 375L -2.6, 480F 0", sy: "150O .86, 195L .86, 310O 1.08, 420G 1, 480L 1, 535O .86, 660G 1.02, 760G 1", sx: "150O 1.04, 195L 1.04, 310O .97, 420G 1, 480L 1, 535O 1.04, 660G 1", tx: "195L 0, 310O .9, 375L .9, 480F 0" },
  ), { tron: true }),
  ve: veTim(TIM, { yen: YEN, ho }, nguoi),
};
