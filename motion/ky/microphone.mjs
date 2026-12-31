import { spec, net, mang } from "./_dung.mjs";
const THAN = "M16.3333 6.6667C16.3333 4.2734 14.3932 2.3333 12 2.3333C9.6068 2.3333 7.6667 4.2734 7.6667 6.6667V10.6667C7.6667 13.0599 9.6068 15 12 15C14.3932 15 16.3333 13.0599 16.3333 10.6667V6.6667Z";
const THANF = "M12 16C14.9413 16 17.3333 13.608 17.3333 10.6667V6.6667C17.3333 3.7253 14.9413 1.3333 12 1.3333S6.6667 3.7253 6.6667 6.6667V10.6667C6.6667 13.608 9.0587 16 12 16Z", THAND = "M7.3352 6.1798C7.3352 3.5042 9.4236 1.3351 12 1.3351C14.5764 1.3351 16.6648 3.5042 16.6648 6.1798V10.4835C16.6648 13.1591 14.5764 15.3281 12 15.3281C9.4236 15.3281 7.3352 13.1591 7.3352 10.4835V6.1798Z";
const GIA = "M20.3333 10.6667C20.3333 15.2693 16.6027 19 12 19C7.3973 19 3.6667 15.2693 3.6667 10.6667";
// Giá võng: hai đầu giữ nguyên, đáy hạ 6,25 x (sy - 1). Chân đứng yên hẳn, đầu trên của chân luôn nằm trong bề dày của giá.
const VONG = [[150, "S", -0.15], [325, "O", 0.75], [510, "G", -0.15], [710, "G", 0]];
const v = (f) => VONG.map(([t, e, d]) => `${t}${e} ${+f(d).toFixed(4)}`).join();
const gia = (c) => net("gia", GIA, c) + net("chan", "M12 20V21.6667", c);
export default {
  y: "Mic rướn lên rồi hứng tiếng nói: thân dồn xuống giá, giá đỡ võng theo sau rồi đẩy thân lên quá một chút, chân đứng yên",
  spec: spec(760, {
    than: { o: "12 16", ty: "140S -1.2, 300O 1, 490G -.5333, 700G 0", sy: "140S 1, 300O .85, 490G 1" },
    gia: { o: "12 10.6667", sy: v((d) => 1 + d / 6.25) },
  }, { tron: true }),
  ve: {
    outline: net("than", THAN) + gia(2),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + net("than", THAN) + gia(1),
    fill: mang("than", THANF) + gia(2),
    "fill-duo": mang("than", THAND, 2, 'opacity=".4"') + gia(1),
  },
};
