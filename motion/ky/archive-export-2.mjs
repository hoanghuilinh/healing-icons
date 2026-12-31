import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { GIAYD } from "./archive-content.mjs";
import { khayVach, tenPhong, thanNoi } from "./archive-export.mjs";
const H = Math.SQRT1_2, CHEO = [H, -H], DAI = 8.0139, THEM = 6, DAU = "M21.6667 7V2.3333H17", GOC = [21.3333, 2.6667];
/** Mũi tên chéo: quãng đi của đầu và đuôi dọc theo hướng lên phải. */
export const phongCheo = (dur, dau, duoi) => tenPhong(dur, CHEO, DAI, THEM, dau, duoi);
const than = `M21.3333 2.6667L15.6667 8.3333L${15.6667 - THEM * H} ${8.3333 + THEM * H}`;
export default {
  y: "Mũi tên co mình lùi chéo ép khay dồn về góc dưới trái, rồi phóng vút ra góc trên phải; khay giật ngửa ngược hướng phóng, đứng trên góc trái rồi đổ xuống chạm đất",
  spec: spec(920, {
    ...phongCheo(920, "170O -2.6, 210L -2.6, 335F 1.25, 430O 1.4, 475L 1.4, 660G -.3, 800G 0", "170O -.9, 240L -.9, 400G .9, 475L .9, 675G -.25, 805G 0"),
    khay: { o: "3.6667 21.3333", tx: "170O -1, 295L -1, 440G .1, 640G 0", ty: "170O 1, 295L 1, 440G 1.2, 640F 0", r: "295L 0, 435O -8, 475L -8, 640F 0", sy: "170O .95, 295L .95, 400O 1, 640L 1, 700O .93, 800G 1.01, 890G 1" },
    mieng: { o: "12 15", up: "khay", ty: "170O .4, 295L .4, 425O 1, 475L 1, 640F -.4, 705O .5, 820G 0" },
  }, { tron: true }),
  ve: khayVach({
    vach: [["khay", "M20.3333 27V10.7719"], ["khay", "M13.228 3.6667H6.3333C4.86 3.6667 3.6667 4.8613 3.6667 6.3333V27"]], vachD: [["khay", GIAYD]],
    ho: netDen("dau", DAU, 6) + netDen("than", "M21.3333 2.6667L15.6667 8.3333", 6) + netDen("noi", than, 6, 'data-an="" opacity="0"'),
  }, (c) => thanNoi(GOC, CHEO, DAI, THEM, c) + net("dau", DAU, c)),
};
