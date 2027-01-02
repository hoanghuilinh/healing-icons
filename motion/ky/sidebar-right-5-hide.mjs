import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { netDen } from "./file.mjs";
import { gon } from "./layout-move-to-bottom.mjs";
import { muiV } from "./sidebar-left-hide.mjs";
// Vạch là hai nửa que nối bản lề ở giữa: giữa vạch đi theo mũi V, hai đầu đi sau nên que gập thành hình mũi nhọn. Giữa vạch tới sát x = 20,3333 rồi hai đầu theo tới thì que nằm khít trong mép phải.
const T = { chop: [11.6667, 12], canh: [[8.6667, 9], [8.6667, 15]], huong: 1 }, CHAM = 16.3333 - 11.6667 - 3.3, NUA = 4.3333, GAP = 1, NGUOC = 0.55, MEP = 3.94, DO = 180 / Math.PI;
const VIEN = "M17.6667 3.6667H6.3333C4.8606 3.6667 3.6667 4.8606 3.6667 6.3333V17.6667C3.6667 19.1395 4.8606 20.3333 6.3333 20.3333H17.6667C19.1395 20.3333 20.3333 19.1395 20.3333 17.6667V6.3333C20.3333 4.8606 19.1395 3.6667 17.6667 3.6667Z";
const DAC = "M17.6667 2.6667H6.3333C4.3106 2.6667 2.6667 4.3107 2.6667 6.3333V17.6667C2.6667 19.6894 4.3106 21.3333 6.3333 21.3333H17.6667C19.6894 21.3333 21.3333 19.6894 21.3333 17.6667V6.3333C21.3333 4.3107 19.6894 2.6667 17.6667 2.6667Z";
/** Hai đầu không tụt sau giữa quá GAP (gập 13 độ) lúc bị húc và không đi trước giữa quá NGUOC lúc bật về (7 độ), để không thành mũi nhọn ngược. mui, cup: mũi V; ve: giữa vạch tự bật về, tính từ lúc `buong`; dau: hai đầu vạch dời ngang; ca: cả hộp. */
export const gapDoi = (dur, { mui, cup, ve, buong, dau, ca: { o = "12 12", ...ca } }) => {
  const [X, W, E0] = [mui, ve, dau].map((m) => doc("tx", m, dur)), giua = (t) => (t <= buong ? Math.min(MEP, Math.max(0, X(t) - CHAM)) : W(t)), E = (t) => Math.min(giua(t) + NGUOC, Math.max(E0(t), giua(t) - GAP)), g = (t) => Math.asin((giua(t) - E(t)) / NUA) * DO;
  const M = muiV(dur, T, { tx: X, cup }), tx = ghi(giua, dur), nua = (h) => ({ o: "16.3333 12", tx, r: ghi((t) => h * g(t), dur) });
  // Hai nửa que cắt phẳng ở giữa và một chấm tròn làm khớp: không chồng mép nên giữa que không đậm thành nút.
  const que = (ve) => ve("tren", "M15.3333 12V7.6667A1 1 0 0 1 17.3333 7.6667V12Z") + ve("duoi", "M15.3333 12V16.3333A1 1 0 0 0 17.3333 16.3333V12Z") + ve("khop", "M15.36 12A.9733 .9733 0 1 0 17.3067 12A.9733 .9733 0 1 0 15.36 12Z"), vach = (c) => que((p, d) => mang(p, d, c)) + M.ve((p, d) => net(p, d, c));
  return {
    do: { giua, E, X, g },
    spec: spec(dur, { root: { o, ...ca }, ...nhe({ tren: nua(-1), duoi: nua(1), khop: { o: "16.3333 12", tx }, ...M.bp }) }, { tron: true }),
    ve: {
      outline: vach(2) + net("hop", VIEN), "outline-duo": mang("hop", VIEN, 2, 'opacity=".3"') + vach(1) + net("hop", VIEN),
      // Bản tô: vạch chui khuất sau gờ phải của hộp, gờ luôn liền.
      fill: khoet(que((p, d) => den(p, d)) + M.ve((p, d) => netDen(p, d)) + '<path fill="#fff" d="M18.5 0H40V24H18.5Z"/>', mang("hop", DAC)), "fill-duo": mo(0.4, mang("hop", DAC, 2)) + vach(1),
    },
  };
};
export default {
  y: "Húc oằn vạch: mũi V lùi lấy đà rồi húc đúng giữa vạch, vạch oằn theo đầu mũi, giữa vạch chạm mép phải trước, hai đầu quất theo, cả vạch dán bẹp vào mép, giữ một nhịp rồi vạch bật thẳng ra đẩy mũi V về chỗ",
  ...gon(gapDoi(900, {
    mui: "130S -1.4, 150L -1.4, 345S 5.37, 515L 5.37, 685G -.5, 790S .1, 870S 0", cup: "150L 0, 235S 8, 375L 8, 450S -4, 520L -4, 675G 3, 820S 0",
    ve: "515L 3.94, 685G -.5, 800S .12, 880S 0", buong: 515, dau: "248L 0, 318S 2.2, 364F 3.94, 518L 3.94, 692G -.6, 808S .12, 882S 0",
    ca: { tx: "130S -.3, 225S 0, 330L 0, 378S .6, 445O 1.5, 530L 1.5, 705G -.35, 860S 0" },
  })),
};
