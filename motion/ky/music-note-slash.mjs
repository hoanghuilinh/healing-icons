import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { dongNot, notCo } from "./music-note-2-sparkle.mjs";
const VACH = "M21.3333 2.6667L2.6667 21.3333", NOT = notCo(-0.6667);
// Đầu nốt tròn quay quanh chính tâm nó nên không cần quay: hai cung nét đi theo dau, chỉ dịch theo cú giật.
const TREN = "M9.98 14.02a4 4 0 0 0-5.2933 5.2933", DUOI = "M7.9907 21.6533q.1693.0133.3427.0133a4 4 0 0 0 3.9867-4.3307";
// Vạch chỉ trượt dọc thân nó, đuôi luôn cắt trọn đầu nốt nên lúc nào cũng còn là nốt bị gạch.
const DEM = "M12.3333 17.6667A4 4 0 1 1 4.3333 17.6667A4 4 0 1 1 12.3333 17.6667Z";
// Khe hở rộng 1,5 nằm bên dưới phải vạch, dài ngắn cùng vạch, dùng chung cho nền Outline Duo và hai bản tô.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" d="M22.3933 3.7267L3.7267 22.3933"/>';
// Cuống và cờ vẽ dài quá vạch rồi bị chặn ngay dưới thân vạch, nên lắc tới đâu cũng chạm vạch mà không lòi sang khe.
// Phần cờ vẽ dài quá vạch cũng bị chặn ở bản tô, để không lòi sang bên kia khe.
const HO = KHE + '<path fill="#000" d="M14.8 9.8L27.2667-2.6667H40V26.6667H14.8Z"/>';
const CHAN = '<path fill="#000" d="M27.8933-2.6667L-1.44 26.6667H40V-2.6667Z"/>';
const vien = khoet(CHAN, NOT.cuong, "c") + net("dau", TREN) + net("dau", DUOI);
const GIAT = "150O -.4, 200G -.4, 335G 0, 362L 0, 425O 1.3333, 465G 1.3333, 630G -.16, 760G 0", chieu = (k) => GIAT.replace(/(-?[\d.]+)(?=,|$)/g, (v) => +(v * k).toFixed(3));
export default {
  y: "Nốt nhạc đang lắc sang phải theo nhịp thì vạch chéo chém thẳng xuống, nốt khựng lại giật ngược sang trái, cờ văng trễ rồi cả nốt đứng im sau vạch",
  spec: spec(860, {
    ...dongNot(860, { dx: -0.6667, huong: [-Math.SQRT1_2, Math.SQRT1_2], go: GIAT, lac: "150O -4, 190G -4, 345S 7, 362L 7, 455O -10, 490G -10, 650G 1.6, 780G 0", co1: "170G 2, 215G 2, 330S -5, 362L -5, 470O 8, 505G 8, 670G -2, 800G 0", co2: "190G 2, 235G 2, 345S -4, 370L -4, 485O 6, 520G 6, 690G -2, 815G 0" }),
    dau: { o: "8.3333 17.6667", tx: chieu(-Math.SQRT1_2), ty: chieu(Math.SQRT1_2) },
    vach: { o: "12 12", tx: "165S 1.6, 240L 1.6, 350F -.5333, 395O -.9333, 600G .16, 730G 0", ty: "165S -1.6, 240L -1.6, 350F .5333, 395O .9333, 600G -.16, 730G 0" },
  }, { tron: true }),
  ve: {
    outline: vien + net("vach", VACH, 2),
    "outline-duo": mo(0.3, khoet(KHE, mang("dau", DEM, 2), "n")) + vien + net("vach", VACH),
    fill: khoet(HO, NOT.fill, "n") + net("vach", VACH, 2),
    "fill-duo": khoet(HO, NOT["fill-duo"], "n") + net("vach", VACH),
  },
};
