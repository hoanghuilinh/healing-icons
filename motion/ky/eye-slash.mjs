import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
const MI = "M6.4103 17.5897C4.6249 16.356 3.4198 14.71 2.7256 13.4844C2.2024 12.5608 2.2024 11.4393 2.7256 10.5157C3.9882 8.2868 6.9407 4.6668 11.9999 4.6668C14.2773 4.6668 16.1279 5.4004 17.5895 6.4104", MI2 = "M20.436 9.2201C20.7707 9.6772 21.0492 10.1185 21.2741 10.5156C21.7973 11.4392 21.7973 12.5607 21.2741 13.4843C20.0115 15.7132 17.0591 19.3332 11.9999 19.3332C11.4565 19.3332 10.9374 19.2915 10.4421 19.2141";
const NGUOI = "M9.4073 14.5928C8.7437 13.9292 8.3333 13.0125 8.3333 12C8.3333 9.9749 9.9749 8.3333 12 8.3333C13.0125 8.3333 13.9292 8.7437 14.5927 9.4072", VACH = "M21.3333 2.6667L2.6667 21.3333";
// Vạch rút lên thì mi dưới và vòng con ngươi mọc nối vào chỗ khe hở vừa trống; vạch chém xuống thì chúng rút lại nhường khe.
const NOI = "M10.4421 19.2141C8.8616 18.9673 7.5243 18.3591 6.4103 17.5897", NOIN = "M9.4073 14.5928A3.6667 3.6667 0 0 0 15.176 13.8333";
const mi = () => net("tren", MI) + net("mat", MI2) + net("noi", NOI, 1, AN), nguoi = (c) => net("nguoi", NGUOI, c) + net("noin", NOIN, c, AN), vach = (c) => net("vach", VACH, c);
// Khe hở nằm một bên vạch, là dải rộng w dính theo vạch, dài ngắn cùng vạch.
const khe = (w, part = "vach", dau = "round") => { const k = +(w / 2 / Math.SQRT2).toFixed(3); return `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="${dau}" d="M${21.3333 + k} ${2.6667 + k}L${2.6667 + k} ${21.3333 + k}"/>`; };
// Con ngươi bản tô lúc nghỉ bị khoét rộng hơn khe (tới 3,6): phần khoét thêm là một dải riêng, vạch nhấc lên thì nó trượt vào nấp trong khe.
const KHEN = '<path data-part="khen" fill="none" stroke="#000" stroke-width="1.9333" d="M24.044 5.3773L5.3773 24.044"/>';
const NEN = "M2.7259 10.5156C3.9885 8.2864 6.9409 4.3333 12 4.3333S20.012 8.2864 21.2745 10.5156C21.7976 11.4392 21.7976 12.5605 21.2745 13.4844C20.012 15.7132 17.0595 19.6667 12 19.6667S3.9885 15.7132 2.7259 13.4844C2.2027 12.5605 2.2027 11.4392 2.7259 10.5156Z";
const NUA = "M9.4073 14.5928A3.6667 3.6667 0 0 1 14.5927 9.4073Z", NUA2 = "M10.02 13.98A2.8 2.8 0 0 0 13.98 10.02Z";
const KHOI = "M22.1447 10.0228C20.7293 7.5248 17.5301 4 12.0001 4C6.4701 4 3.2709 7.5248 1.8562 10.0228C1.1544 11.2611 1.1544 12.7389 1.8556 13.9772C3.2709 16.4752 6.4701 20 12.0001 20C17.5301 20 20.7293 16.4752 22.144 13.9772C22.8459 12.7396 22.8459 11.2611 22.1447 10.0228Z", TRON = "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8";
const mat = { o: "12 12", sy: "160O 1.06, 300G 1.06, 425S .8, 465G .8, 640G 1.03, 780G 1", tx: "308G 0, 425S -.5333, 465G -.5333, 640G .1333, 780G 0", ty: "308G 0, 425S .4, 465G .4, 640G -.1333, 780G 0" };
const VACHD = { d: "170S .42, 225G .42, 350F 0", tx: "170S .4667, 225G .4667, 350F -.5333, 395O -1, 610G .2, 750G 0", ty: "170S -.4667, 225G -.4667, 350F .5333, 395O 1, 610G -.2, 750G 0" };
export default {
  y: "Vạch chéo nhấc ngược lên góc phải để lộ mắt mở to, rồi chém thẳng xuống góc trái, mắt sụp theo nhát chém rồi mở lại",
  spec: spec(860, {
    mat,
    // Vạch rút còn hơn nửa chiều dài, đầu trên luôn cắt qua mí nên lúc nào cũng còn là mắt bị gạch.
    vach: { o: "12 12", ...VACHD },
    // Khe thứ hai đi theo mắt, nên nền mờ không lòi khỏi đầu mí khi mắt dẹp.
    khem: { o: "12 12", up: "mat", d: "60S .24, 170S .52, 225G .52, 350F .1, 600L .1, 780G 0" },
    khen: { o: "12 12", ...VACHD, tx2: "55S -1.36, 330L -1.36, 400G 0", ty2: "55S -1.36, 330L -1.36, 400G 0" },
    // Mắt dẹp xuống thì đầu mí trên và đầu vòng con ngươi rút lại một chút, không thò sang bên kia vạch.
    tren: { o: "12 12", up: "mat", d: "300G 0, 425S .06, 465G .06, 610G 0" }, nguoi: { o: "12 12", up: "mat", d: "300G 0, 425S .08, 465G .08, 610G 0" },
    noi: { o: "12 12", up: "mat", d: "0L 1, 72L 1, 150S 0, 270L 0, 325F 1", op: "0L 0, 72L 0, 73L 1, 324L 1, 325L 0" },
    noin: { o: "12 12", up: "mat", d: "0L 1, 116L 1, 172S 0, 222L 0, 280S 1", op: "0L 0, 116L 0, 117L 1, 279L 1, 280L 0" },
    nuan: { o: "12 12", up: "mat", op: "0L 0, 112L 0, 128L 1, 270L 1, 286L 0" },
  }, { tron: true }),
  ve: {
    outline: mi() + nguoi(2) + vach(2),
    "outline-duo": mo(0.3, khoet(khe(3) + khe(3, "khem", "butt") + den("mat", NUA) + den("nuan", NUA2, AN), mang("mat", NEN, 2))) + nguoi(1) + vach(1) + mi(),
    fill: khoet(den("mat", TRON), mang("mat", KHOI)) + vach(2),
    "fill-duo": mo(0.4, khoet(khe(3), mang("mat", KHOI, 2))) + vach(1) + khoet(khe(3) + KHEN, mang("mat", TRON), "n"),
  },
};
