import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { dongNot, notCo } from "./music-note-2-sparkle.mjs";
const VACH = "M16 2L2 16", NOT = notCo(-0.5);
// Đầu nốt tròn quay quanh chính tâm nó nên không cần quay: hai cung nét đi theo dau, chỉ dịch theo cú giật.
const TREN = "M7.485 10.515a3 3 0 0 0-3.97 3.97", DUOI = "M5.993 16.24q.127.01.257.01a3 3 0 0 0 2.99-3.248";
// Vạch rút lên thì cung này mọc nối hai cung kia cho đầu nốt liền lại; vạch chém xuống thì nó rút lại nhường khe.
const NOI = "M5.9931 16.2392A3 3 0 0 1 3.515 14.485", DEM = "M9.25 13.25A3 3 0 1 1 3.25 13.25A3 3 0 1 1 9.25 13.25Z";
// Khe hở rộng 1,5 nằm bên dưới phải vạch, dài ngắn cùng vạch, dùng chung cho nền Outline Duo và hai bản tô.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="2.25" stroke-linecap="round" d="M16.795 2.795L2.795 16.795"/>';
// Cuống và cờ vẽ dài quá vạch rồi bị chặn ngay dưới thân vạch, nên lắc tới đâu cũng chạm vạch mà không lòi sang khe.
// Phần cờ vẽ dài quá vạch cũng bị chặn ở bản tô, để không lòi sang bên kia khe.
const HO = KHE + '<path fill="#000" d="M11.1 7.35L20.45-2H30V20H11.1Z"/>';
const CHAN = '<path fill="#000" d="M20.92-2L-1.08 20H30V-2Z"/>';
const vien = khoet(CHAN, NOT.cuong, "c") + net("dau", TREN) + net("dau", DUOI) + net("noi", NOI, 1, AN);
const GIAT = "150O -.3, 200G -.3, 335G 0, 362L 0, 425O 1, 465G 1, 630G -.12, 760G 0", chieu = (k) => GIAT.replace(/(-?[\d.]+)(?=,|$)/g, (v) => +(v * k).toFixed(3));
export default {
  y: "Nốt nhạc đang lắc sang phải theo nhịp thì vạch chéo chém thẳng xuống, nốt khựng lại giật ngược sang trái, cờ văng trễ rồi cả nốt đứng im sau vạch",
  spec: spec(860, {
    ...dongNot(860, { dx: -0.5, huong: [-Math.SQRT1_2, Math.SQRT1_2], go: GIAT, lac: "150O -4, 190G -4, 345S 7, 362L 7, 455O -10, 490G -10, 650G 1.6, 780G 0", co1: "170G 2, 215G 2, 330S -5, 362L -5, 470O 8, 505G 8, 670G -2, 800G 0", co2: "190G 2, 235G 2, 345S -4, 370L -4, 485O 6, 520G 6, 690G -2, 815G 0" }),
    dau: { o: "6.25 13.25", tx: chieu(-Math.SQRT1_2), ty: chieu(Math.SQRT1_2) },
    noi: { o: "6.25 13.25", up: "dau", d: "0L 1, 40L 1, 120S 0, 285L 0, 330F 1", op: "0L 0, 40L 0, 41L 1, 329L 1, 330L 0" },
    vach: { o: "9 9", d: "165S .3, 240L .3, 350F 0", tx: "165S .35, 240L .35, 350F -.4, 395O -.7, 600G .12, 730G 0", ty: "165S -.35, 240L -.35, 350F .4, 395O .7, 600G -.12, 730G 0" },
  }, { tron: true }),
  ve: {
    outline: vien + net("vach", VACH, 2),
    "outline-duo": mo(0.3, khoet(KHE, mang("dau", DEM, 2), "n")) + vien + net("vach", VACH),
    fill: khoet(HO, NOT.fill, "n") + net("vach", VACH, 2),
    "fill-duo": khoet(HO, NOT["fill-duo"], "n") + net("vach", VACH),
  },
};
