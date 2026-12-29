import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
const MI = "M4.8077 13.1923C3.4687 12.267 2.56488 11.0325 2.04418 10.1133C1.65178 9.42061 1.65178 8.57951 2.04418 7.88681C2.99118 6.21511 5.2055 3.50009 8.9999 3.50009C10.708 3.50009 12.0959 4.0503 13.1921 4.8078", MI2 = "M15.327 6.9151C15.578 7.2579 15.7869 7.58889 15.9556 7.88669C16.348 8.57939 16.348 9.42049 15.9556 10.1132C15.0086 11.7849 12.7943 14.4999 8.99994 14.4999C8.59234 14.4999 8.20304 14.4686 7.83154 14.4106";
const NGUOI = "M7.05551 10.9446C6.55781 10.4469 6.25 9.7594 6.25 9C6.25 7.4812 7.4812 6.25 9 6.25C9.7594 6.25 10.4469 6.55779 10.9445 7.05539", VACH = "M16 2L2 16";
// Vạch rút lên thì mi dưới và vòng con ngươi mọc nối vào chỗ khe hở vừa trống; vạch chém xuống thì chúng rút lại nhường khe.
const NOI = "M7.83154 14.4106C6.6462 14.2255 5.6432 13.7693 4.8077 13.1923", NOIN = "M7.05551 10.9446A2.75 2.75 0 0 0 11.382 10.375";
const mi = () => net("tren", MI) + net("mat", MI2) + net("noi", NOI, 1, AN), nguoi = (c) => net("nguoi", NGUOI, c) + net("noin", NOIN, c, AN), vach = (c) => net("vach", VACH, c);
// Khe hở nằm một bên vạch, là dải rộng w dính theo vạch, dài ngắn cùng vạch.
const khe = (w, part = "vach", dau = "round") => { const k = +(w / 2 / Math.SQRT2).toFixed(3); return `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="${dau}" d="M${16 + k} ${2 + k}L${2 + k} ${16 + k}"/>`; };
// Con ngươi bản tô lúc nghỉ bị khoét rộng hơn khe (tới 3,6): phần khoét thêm là một dải riêng, vạch nhấc lên thì nó trượt vào nấp trong khe.
const KHEN = '<path data-part="khen" fill="none" stroke="#000" stroke-width="1.45" d="M18.033 4.033L4.033 18.033"/>';
const NEN = "M2.0444 7.8867C2.9914 6.2148 5.2057 3.25 9 3.25S15.009 6.2148 15.9559 7.8867C16.3482 8.5794 16.3482 9.4204 15.9559 10.1133C15.009 11.7849 12.7946 14.75 9 14.75S2.9914 11.7849 2.0444 10.1133C1.652 9.4204 1.652 8.5794 2.0444 7.8867Z";
const NUA = "M7.0555 10.9446A2.75 2.75 0 0 1 10.9445 7.0555Z", NUA2 = "M7.515 10.485A2.1 2.1 0 0 0 10.485 7.515Z";
const KHOI = "M16.6085 7.51709C15.547 5.64359 13.1476 3 9.00007 3C4.85257 3 2.45318 5.64359 1.39218 7.51709C0.865779 8.44579 0.865775 9.55421 1.39168 10.4829C2.45318 12.3564 4.85257 15 9.00007 15C13.1476 15 15.547 12.3564 16.608 10.4829C17.1344 9.55471 17.1344 8.44579 16.6085 7.51709Z", TRON = "M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6";
const mat = { o: "9 9", sy: "160O 1.06, 270G 1.06, 420O .8, 460G .8, 640G 1.03, 780G 1", tx: "290G 0, 420O -.4, 460G -.4, 640G .1, 780G 0", ty: "290G 0, 420O .3, 460G .3, 640G -.1, 780G 0" };
const VACHD = { d: "170S .42, 225G .42, 350F 0", tx: "170S .35, 225G .35, 350F -.4, 395O -.75, 610G .15, 750G 0", ty: "170S -.35, 225G -.35, 350F .4, 395O .75, 610G -.15, 750G 0" };
export default {
  y: "Vạch chéo nhấc ngược lên góc phải để lộ mắt mở to, rồi chém thẳng xuống góc trái, mắt sụp theo nhát chém rồi mở lại",
  spec: spec(860, {
    mat,
    // Vạch rút còn hơn nửa chiều dài, đầu trên luôn cắt qua mí nên lúc nào cũng còn là mắt bị gạch.
    vach: { o: "9 9", ...VACHD },
    // Khe thứ hai đi theo mắt, nên nền mờ không lòi khỏi đầu mí khi mắt dẹp.
    khem: { o: "9 9", up: "mat", d: "60S .24, 170S .52, 225G .52, 350F .1, 600L .1, 780G 0" },
    khen: { o: "9 9", ...VACHD, tx2: "55S -1.02, 330L -1.02, 400G 0", ty2: "55S -1.02, 330L -1.02, 400G 0" },
    // Mắt dẹp xuống thì đầu mí trên và đầu vòng con ngươi rút lại một chút, không thò sang bên kia vạch.
    tren: { o: "9 9", up: "mat", d: "275G 0, 420O .06, 460G .06, 610G 0" }, nguoi: { o: "9 9", up: "mat", d: "275G 0, 420O .08, 460G .08, 610G 0" },
    noi: { o: "9 9", up: "mat", d: "0L 1, 72L 1, 150S 0, 270L 0, 325F 1", op: "0L 0, 72L 0, 73L 1, 324L 1, 325L 0" },
    noin: { o: "9 9", up: "mat", d: "0L 1, 116L 1, 172S 0, 222L 0, 280S 1", op: "0L 0, 116L 0, 117L 1, 279L 1, 280L 0" },
    nuan: { o: "9 9", up: "mat", op: "0L 0, 112L 0, 128L 1, 270L 1, 286L 0" },
  }, { tron: true }),
  ve: {
    outline: mi() + nguoi(2) + vach(2),
    "outline-duo": mo(0.3, khoet(khe(2.25) + khe(2.25, "khem", "butt") + den("mat", NUA) + den("nuan", NUA2, AN), mang("mat", NEN, 2))) + nguoi(1) + vach(1) + mi(),
    fill: khoet(den("mat", TRON), mang("mat", KHOI)) + vach(2),
    "fill-duo": mo(0.4, khoet(khe(2.25), mang("mat", KHOI, 2))) + vach(1) + khoet(khe(2.25) + KHEN, mang("mat", TRON), "n"),
  },
};
