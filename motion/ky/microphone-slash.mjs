import { spec, net, mang, khoet, AN } from "./_dung.mjs";
const THAN = "M16.3333 6.6667C16.3333 4.2735 14.3933 2.3333 12 2.3333C9.6067 2.3333 7.6667 4.2735 7.6667 6.6667V10.6667C7.6667 12.2045 8.4677 13.5553 9.6755 14.3244C10.3467 14.7507 11.1467 15 12 15C14.3933 15 16.3333 13.0599 16.3333 10.6667V6.6667Z", VACH = "M21.3333 2.6667L2.6667 21.3333";
const NEN = "M16.3333 6.3333V7.6667L9.4773 14.524A4.3333 4.3333 0 0 1 7.6667 11V6.3333A4.3333 4.3333 0 1 1 16.3333 6.3333Z";
const THANF = "M12 16C14.9413 16 17.3333 13.608 17.3333 10.6667V6.6667C17.3333 3.7253 14.9413 1.3333 12 1.3333S6.6667 3.7253 6.6667 6.6667V10.6667C6.6667 13.608 9.0587 16 12 16Z", THAND = "M7.3352 6.1798C7.3352 3.5042 9.4236 1.3351 12 1.3351C14.5764 1.3351 16.6648 3.5042 16.6648 6.1798V10.4834C16.6648 13.1591 14.5764 15.3281 12 15.3281C9.4236 15.3281 7.3352 13.1591 7.3352 10.4834Z";
// Thân vẽ đủ rồi bị chặn ngay dưới thân vạch, nên rụt tới đâu mép cắt cũng nằm trên vạch.
const CHAN = '<path fill="#000" d="M27.2667-2.6667L-2.0667 26.6667H40V-2.6667Z"/>', chan = (x) => khoet(CHAN, x);
const TRAI = "M3.6667 10.6667A8.32 8.32 0 0 0 6.812 17.188", PHAI = "M20.3333 10.6667A8.3333 8.3333 0 0 1 10.7497 18.9069";
// Vạch rút lên thì đoạn giá này mọc nối hai nửa giá; vạch chém xuống thì đứt ra như cũ.
const NOI = "M10.7497 18.9069A8.3333 8.3333 0 0 1 6.812 17.188";
// Fill Duo: đầu giá bên phải cắt phẳng theo khe.
const CAT = '<path fill="#000" d="M30.9067-2.6667L1.5733 26.6667H-12V-12H30.6667Z"/>';
const gia = (c, p = net("gia", PHAI, c)) => net("trai", TRAI, c) + p + net("noi", NOI, c, AN) + net("chan", "M12 20V21.6667", c);
// Giá võng: hai đầu trên giữ nguyên, đáy hạ 6,25 x (sy - 1), trễ sau thân.
const VONG = [[165, "S", -0.25], [345, "L", -0.25], [375, "G", 0], [495, "O", 0.8], [670, "G", -0.2], [790, "G", 0]];
const v = (f) => VONG.map(([t, e, d]) => `${t}${e} ${+f(d).toFixed(4)}`).join(), GIA = { o: "12 10.6667", sy: v((d) => 1 + d / 6.25) };
export default {
  y: "Vạch chéo rút ngược lên, mic ngóc đầu định nói, vạch chém thẳng xuống, thân mic rụt vào giá, giá võng xuống trễ một nhịp rồi đẩy mic về",
  spec: spec(860, {
    vach: { o: "12 12", d: "180S .34, 235L .34, 350F 0", tx: "180S .4667, 235L .4667, 350F -.5333, 395O -.9333, 610G .2, 750G 0", ty: "180S -.4667, 235L -.4667, 350F .5333, 395O .9333, 610G -.2, 750G 0" },
    than: { o: "12 16", ty: "170S -.7333, 352L -.7333, 455O 1.7333, 495G 1.7333, 665G -.2667, 785G 0", sy: "352L 1, 455O .86, 495G .86, 665G 1.02, 785G 1", tx: "352L 0, 455O 1, 495G 1, 665G -.1333, 785G 0", r: "352L 0, 455O 3, 495G 3, 665G -.6, 785G 0" },
    gia: GIA, trai: { ...GIA, d: "375L 0, 495O .08, 670G 0" },
    chan: { o: "12 21.3333", ty: v((d) => Math.max(0, d) * 0.7333) },
    noi: { ...GIA, d: "0L 1, 105L 1, 175S 0, 290L 0, 332F 1", op: "0L 0, 105L 0, 106L 1, 331L 1, 332L 0" },
  }, { tron: true }),
  ve: {
    outline: gia(2) + chan(net("than", THAN)) + net("vach", VACH, 2),
    "outline-duo": gia(1) + chan(mang("than", NEN, 2, 'opacity=".3"') + net("than", THAN)) + net("vach", VACH),
    fill: gia(2) + chan(mang("than", THANF)) + net("vach", VACH, 2),
    "fill-duo": gia(1, khoet(CAT, net("gia", "M20.3333 10.6667C20.3333 15.2693 16.6027 19 12 19A8.3333 8.3333 0 0 1 8 17.9773"), "p")) + chan(mang("than", THAND, 2, 'opacity=".4"')) + net("vach", VACH),
  },
};
