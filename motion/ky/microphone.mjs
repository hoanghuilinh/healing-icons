import { spec, net, mang } from "./_dung.mjs";
const THAN = "M12.25 5C12.25 3.20507 10.7949 1.75 9 1.75C7.20507 1.75 5.75 3.20507 5.75 5V8C5.75 9.79493 7.20507 11.25 9 11.25C10.7949 11.25 12.25 9.79493 12.25 8V5Z";
const THANF = "M9 12C11.206 12 13 10.206 13 8V5C13 2.794 11.206 1 9 1S5 2.794 5 5V8C5 10.206 6.794 12 9 12Z", THAND = "M5.50142 4.63488C5.50142 2.62818 7.0677 1.00136 8.99999 1.00136C10.9323 1.00136 12.4986 2.62818 12.4986 4.63488V7.8626C12.4986 9.8693 10.9323 11.4961 8.99999 11.4961C7.0677 11.4961 5.50142 9.8693 5.50142 7.8626V4.63488Z";
const GIA = "M15.25 8C15.25 11.452 12.452 14.25 9 14.25C5.548 14.25 2.75 11.452 2.75 8";
// Giá võng: hai đầu giữ nguyên, đáy hạ 6,25 x (sy - 1). Chân đứng yên hẳn, đầu trên của chân luôn nằm trong bề dày của giá.
const VONG = [[150, "S", -0.15], [315, "O", 0.75], [490, "G", -0.25], [630, "G", 0.45], [770, "G", -0.05], [860, "G", 0]];
const v = (f) => VONG.map(([t, e, d]) => `${t}${e} ${+f(d).toFixed(4)}`).join();
const gia = (c) => net("gia", GIA, c) + net("chan", "M9 15V16.25", c);
export default {
  y: "Mic hứng tiếng nói hai nhịp, mạnh rồi nhẹ: thân dồn xuống giá, giá đỡ võng theo sau rồi đẩy thân lên, chân đứng yên",
  spec: spec(880, {
    than: { o: "9 12", ty: "140S -.9, 300O .75, 440G -.8, 580G .35, 720G -.1, 840G 0", sy: "140S 1, 300O .85, 440G 1, 580G .94, 720G 1" },
    gia: { o: "9 8", sy: v((d) => 1 + d / 6.25) },
  }, { tron: true }),
  ve: {
    outline: net("than", THAN) + gia(2),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + net("than", THAN) + gia(1),
    fill: mang("than", THANF) + gia(2),
    "fill-duo": mang("than", THAND, 2, 'opacity=".4"') + gia(1),
  },
};
