import { spec, net, mang, khoet, AN } from "./_dung.mjs";
const THAN = "M12.25 5C12.25 3.2051 10.795 1.75 9 1.75C7.205 1.75 5.75 3.2051 5.75 5V8C5.75 9.1534 6.35079 10.1665 7.25659 10.7433C7.76 11.063 8.36 11.25 9 11.25C10.795 11.25 12.25 9.7949 12.25 8V5Z", VACH = "M16 2L2 16";
const NEN = "M12.25 4.75V5.75L7.108 10.893A3.25 3.25 0 0 1 5.75 8.25V4.75A3.25 3.25 0 1 1 12.25 4.75Z";
const THANF = "M9 12C11.206 12 13 10.206 13 8V5C13 2.794 11.206 1 9 1S5 2.794 5 5V8C5 10.206 6.794 12 9 12Z", THAND = "M5.50142 4.63487C5.50142 2.62816 7.0677 1.00134 8.99999 1.00134C10.9323 1.00134 12.4986 2.62816 12.4986 4.63487V7.86258C12.4986 9.8693 10.9323 11.4961 8.99999 11.4961C7.0677 11.4961 5.50142 9.8693 5.50142 7.86258Z";
// Thân vẽ đủ rồi bị chặn ngay dưới thân vạch, nên rụt tới đâu mép cắt cũng nằm trên vạch.
const CHAN = '<path fill="#000" d="M20.45-2L-1.55 20H30V-2Z"/>', chan = (x) => khoet(CHAN, x);
const TRAI = "M2.75 8A6.24 6.24 0 0 0 5.109 12.891", PHAI = "M15.25 8A6.25 6.25 0 0 1 8.0623 14.1802";
// Vạch rút lên thì đoạn giá này mọc nối hai nửa giá; vạch chém xuống thì đứt ra như cũ.
const NOI = "M8.06229 14.1802A6.25 6.25 0 0 1 5.10901 12.891";
// Fill Duo: đầu giá bên phải cắt phẳng theo khe.
const CAT = '<path fill="#000" d="M23.18-2L1.18 20H-9V-9H23Z"/>';
const gia = (c, p = net("gia", PHAI, c)) => net("trai", TRAI, c) + p + net("noi", NOI, c, AN) + net("chan", "M9 15V16.25", c);
// Giá võng: hai đầu trên giữ nguyên, đáy hạ 6,25 x (sy - 1), trễ sau thân.
const VONG = [[165, "S", -0.25], [345, "L", -0.25], [375, "G", 0], [495, "O", 0.8], [670, "G", -0.2], [790, "G", 0]];
const v = (f) => VONG.map(([t, e, d]) => `${t}${e} ${+f(d).toFixed(4)}`).join(), GIA = { o: "9 8", sy: v((d) => 1 + d / 6.25) };
export default {
  y: "Vạch chéo rút ngược lên, mic ngóc đầu định nói, vạch chém thẳng xuống, thân mic rụt vào giá, giá võng xuống trễ một nhịp rồi đẩy mic về",
  spec: spec(860, {
    vach: { o: "9 9", d: "180S .34, 235L .34, 350F 0", tx: "180S .35, 235L .35, 350F -.4, 395O -.7, 610G .15, 750G 0", ty: "180S -.35, 235L -.35, 350F .4, 395O .7, 610G -.15, 750G 0" },
    than: { o: "9 12", ty: "170S -.55, 352L -.55, 455O 1.3, 495G 1.3, 665G -.2, 785G 0", sy: "352L 1, 455O .86, 495G .86, 665G 1.02, 785G 1", tx: "352L 0, 455O .75, 495G .75, 665G -.1, 785G 0", r: "352L 0, 455O 3, 495G 3, 665G -.6, 785G 0" },
    gia: GIA, trai: { ...GIA, d: "375L 0, 495O .08, 670G 0" },
    chan: { o: "9 16", ty: v((d) => Math.max(0, d) * 0.55) },
    noi: { ...GIA, d: "0L 1, 105L 1, 175S 0, 290L 0, 332F 1", op: "0L 0, 105L 0, 106L 1, 331L 1, 332L 0" },
  }, { tron: true }),
  ve: {
    outline: gia(2) + chan(net("than", THAN)) + net("vach", VACH, 2),
    "outline-duo": gia(1) + chan(mang("than", NEN, 2, 'opacity=".3"') + net("than", THAN)) + net("vach", VACH),
    fill: gia(2) + chan(mang("than", THANF)) + net("vach", VACH, 2),
    "fill-duo": gia(1, khoet(CAT, net("gia", "M15.25 8C15.25 11.452 12.452 14.25 9 14.25A6.25 6.25 0 0 1 6 13.483"), "p")) + chan(mang("than", THAND, 2, 'opacity=".4"')) + net("vach", VACH),
  },
};
