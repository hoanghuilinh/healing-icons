import { spec, mang, khoet, den } from "./_dung.mjs";
import { SAO, saoTheo, veSao } from "./star-lock.mjs";
const YEN = "M12 17.58L6.0253 20.72L7.1667 14.068L2.3333 9.356L9.0133 8.3853L12 2.3333L14.9867 8.3853L21.6667 9.356L20.4667 10.5264";
// Fill gốc cắt vát thêm một vệt nhỏ ở khe giữa hai chân sao: chỉ khoét lúc nghỉ ("vet").
// Fill Duo gốc vẽ người lệch lên trên phải (0,3333 và 0,6667).
const v4 = (n) => +n.toFixed(4), hinh = (s) => {
  const x = s === "fill-duo" ? 0.3333 : 0, y = s === "fill-duo" ? -0.6667 : 0, d = (t) => { let i = 0; return t.replace(/-?[\d.]+/g, (n) => v4(+n + (i++ % 2 ? y : x))); };
  return [d("M17.6667 16.6667C18.7713 16.6667 19.6667 15.7713 19.6667 14.6667C19.6667 13.5621 18.7713 12.6667 17.6667 12.6667C16.5621 12.6667 15.6667 13.5621 15.6667 14.6667C15.6667 15.7713 16.5621 16.6667 17.6667 16.6667Z"),
    d("M20.4681 23.3333L14.8653 23.3333C14.323 23.3333 13.8113 23.0684 13.4956 22.6244C13.1857 22.1876 13.1049 21.6276 13.2795 21.1271C13.9306 19.2574 15.6935 18.0002 17.6668 18.0002C19.6401 18.0002 21.4031 19.2574 22.0548 21.1278C22.2287 21.6278 22.1479 22.1877 21.838 22.6246C21.5223 23.0686 21.0105 23.3333 20.4681 23.3333Z"),
    // Khe 1,2 đi theo đầu: lúc cúi, vai khuyết ra theo đầu nên hai mảng không dính thành khối.
    `M${v4(14.4667 + x)} ${v4(14.6667 + y)}a3.2 3.2 0 0 0 6.4 0z`];
};
const [DAU, VAI] = hinh(""), nguoi = (c, s) => { const [d, v, q] = hinh(s); return khoet(den("dau", q), mang("vai", v, c), "v") + mang("dau", d, c); };
const ho = (s) => hinh(s).slice(0, 2).map((d, i) => den(i ? "vai" : "dau", d, 'stroke="#000" stroke-width="4" stroke-linejoin="round"')).join("") + (s === "fill" ? den("vet", "M12.1244 18.6419L13 17.6V19.8L12 18.75Z") : "");
/** Cánh sao vỗ xuống đầu người, bản trong khung và bản tự do dùng chung. */
export const voDau = (dur, sao, d, v) => saoTheo(dur, { sao, bp: { dau: { o: "17.6667 14.6667", ...d }, vai: { o: "17.6667 23.3333", ...v }, vet: { o: SAO.tam, op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` } }, dau: [["dau", DAU], ["vai", VAI]], nghi: [[20.4667, 10.5264], [12, 17.58]], khe: 3 });
const DUR = 860, T = 320;
export default {
  y: "Ngôi sao nhấc cánh phải lên cao, người ngẩng nhìn theo, cánh sao vỗ bộp xuống đầu làm người thụt cổ lún vai, người bật thẳng dậy đội cánh sao nảy lên, sao lắc nhẹ rồi đậu yên bên người",
  spec: spec(DUR, voDau(DUR,
    { r: `160S -12, 205L -12, ${T}F 13, ${T + 65}O 16, ${T + 90}L 16, ${T + 225}G -6, ${T + 345}G 2, ${T + 450}G 0`, ty: `160S -.9, 205L -.9, ${T}F .3, ${T + 90}L .3, ${T + 225}G -.4, ${T + 345}G 0`, tx: `160S -.3, 205L -.3, ${T}F .2, ${T + 90}L .2, ${T + 225}G 0` },
    { ty: `185S -.6, ${T - 15}L -.6, ${T + 60}O 1.4, ${T + 90}L 1.4, ${T + 215}G -.95, ${T + 345}G .15, ${T + 450}G 0` },
    { sy: `185S 1.05, ${T - 15}L 1.05, ${T + 60}O .79, ${T + 90}L .79, ${T + 215}G 1.12, ${T + 345}G .98, ${T + 450}G 1`, sx: `${T - 15}L 1, ${T + 60}O 1.05, ${T + 90}L 1.05, ${T + 215}G .97, ${T + 345}G 1` },
  ), { tron: true }),
  ve: veSao({ yen: YEN, ho }, nguoi),
};
