import { spec, track, net, mang, den, khoet } from "./_dung.mjs";
import { veDau } from "./side-profile-heart.mjs";
import { coDai, gatVuon } from "./side-profile.mjs";
import { khung, tai as lay } from "./file.mjs";
const DEM = "M11.1348 7H12.1985A2.1348 2.1348 0 0 1 14.3333 9.1348V10.8652A2.1348 2.1348 0 0 1 12.1985 13H11.1348A2.1348 2.1348 0 0 1 9 10.8652V9.1348A2.1348 2.1348 0 0 1 11.1348 7Z";
const DEMT = "M11.1348 6H12.1985A3.1348 3.1348 0 0 1 15.3333 9.1348V10.8652A3.1348 3.1348 0 0 1 12.1985 14H11.1348A3.1348 3.1348 0 0 1 8 10.8652V9.1348A3.1348 3.1348 0 0 1 11.1348 6Z";
const QUAI = "M11.6667 7V2.5277", KHE = "M10.6667 -1H12.6667V7H10.6667Z", QUAID = "M12.6667 7V1.8613C12.6667 1.3092 12.2188 .8613 11.6667 .8613C11.1146 .8613 10.6667 1.3092 10.6667 1.8613V7Z";
const tai = (c) => net("dem", DEM, c) + net("quai", QUAI, c), goc = veDau(tai, den("dem", DEMT) + den("quai", KHE));
export const DUR = 940;
/** Quai và đệm tai đều đi theo sọ ("so"); đệm chỉ phồng lép quanh giữa nó, đầu dưới của quai dài ngắn theo mép trên đệm nên không chọc vào lòng đệm. */
export const nghe = ({ dau, dem }) => { const P = track("s", dem.s, DUR); return spec(DUR, { ...gatVuon(DUR, dau), quai: khung(DUR, "11.6667 2.5277", "so", (t) => ({ sy: (7.4723 - 3 * lay(P, t) - 1.5 * Math.abs(1 - lay(P, t))) / 4.4723 })), quaid: { o: "11.6667 7", up: "so" }, dem: { o: "11.6667 10", up: "so", ...dem } }, { tron: true }); };
export default {
  y: "Nghe nhạc phiêu theo điệu: đầu rụt ra sau rồi đẩy cằm chúi tới, rụt lại, đẩy tới nhịp thứ hai nhẹ hơn, đệm tai phồng lên đúng lúc từng nhịp dội xuống",
  spec: nghe({
    dau: { r: "130O -5, 290G 11, 330L 11, 460G -4, 600G 8, 630L 8, 790G -1, 890G 0", tx: "130O -1.2, 290G .05, 330L .05, 460G -1.3, 600G .2, 630L .2, 790G 0", ty: "130O -.4, 290G .5, 330L .5, 460G -.4, 600G .4, 630L .4, 790G 0" },
    dem: { s: "130O .86, 220G .86, 310O 1.2, 460G .88, 530G .88, 620O 1.17, 790G .98, 890G 1" },
  }),
  // Bản Outline gốc vẽ tai nghe dưới nét sọ.
  ve: coDai({ ...goc, outline: tai(2) + goc.outline.replace(tai(2), ""), "outline-duo": goc["outline-duo"].replace(/^<g.*?<\/g>/, (n) => khoet(den("dem", DEM), n, "n")), "fill-duo": veDau(() => mang("dem", DEMT) + mang("quaid", QUAID), "")["fill-duo"] }),
};
