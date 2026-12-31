import { spec, track, khoet } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { haiNgoac } from "./chat-bubble-quote.mjs";
import { HOP, KHOI, KHOID, NET, hopDong, veHop } from "./message.mjs";
const NGOAC = haiNgoac(11);
/** Hai giọt rơi trong bong bóng. n1, n2: { ty, sy, sx } của từng giọt so với bong bóng (gốc ở đáy giọt), cộng thêm quãng bong bóng đang lún (f.B) nên khe tới bốn cạnh không bị ép; than, f: như hopDong của message. */
export const haiGiot = (dur, { n1, n2, than, f }) => {
  const B = track("ty", f.B, dur), giot = (x, n) => { const T = track("ty", n.ty, dur); return { ...n, ...khung(dur, `${x} 14`, "than", (t) => ({ ty: tai(T, t) + tai(B, t) })) }; };
  return { ...hopDong(dur, HOP, { o: "7.6667 21.6667", ...than }, f), n1: giot(9, n1), n2: giot(15, n2) };
};
/** Một giọt: treo cao kéo dài ra, rơi thẳng, bẹp lúc chạm đáy rồi nảy về. t: lúc rời; cao, sau: treo cao và rơi sâu mấy đơn vị; roi: rơi mất bao lâu; dau, len: bắt đầu treo lên lúc nào, tới đỉnh trước khi rời bao lâu (đỉnh bong bóng phải nhường chỗ trước). */
export const giotRoi = (t, { cao, sau, roi = 110, dau = 30, len = 100 }) => { const c = t + roi; return {
  ty: `${dau}L 0, ${t - len}S ${-cao}, ${t}L ${-cao}, ${c}F ${sau}, ${c + 65}L ${sau}, ${c + 210}G -.4, ${c + 350}G 0`,
  sy: `${dau}L 1, ${t - len}S 1.08, ${c - 5}L 1.08, ${c + 40}O .8, ${c + 75}L .8, ${c + 210}G 1.05, ${c + 350}G 1`,
  sx: `${dau}L 1, ${t - len}S .96, ${c - 5}L .96, ${c + 40}O 1.1, ${c + 75}L 1.1, ${c + 210}G .98, ${c + 350}G 1`,
}; };
const V = veHop(HOP, NET, KHOI, KHOID), DUR = 960;
export default {
  y: "Bong bóng vươn cao, hai dấu ngoặc treo sát đỉnh như hai giọt mực, rồi rơi tõm xuống lần lượt, mỗi giọt chạm đáy ấn bong bóng lún thêm một nhịp và nghiêng về bên đó, sau cùng bong bóng bật dậy",
  spec: spec(DUR, haiGiot(DUR, {
    n1: giotRoi(150, { cao: 1.7, sau: 1.35, len: 5 }), n2: giotRoi(325, { cao: 1.7, sau: 1.35, dau: 60 }),
    than: { r: "250L 0, 330O -3, 425L -3, 520O 3.4, 565L 3.4, 740G -1.2, 890G 0", tx: "250L 0, 330O .1, 425L .1, 520O -.5, 565L -.5, 740G 0" },
    f: { T: "100S -1.6, 250L -1.6, 330O -.6, 425L -.6, 520O 2.3, 565L 2.3, 740G -.8, 890G 0", B: "250L 0, 330O 1, 425L 1, 520O 1.9, 565L 1.9, 740G -.6, 890G 0", L: "110S .4, 250L .4, 330O 0, 425L 0, 520O -.7, 565L -.7, 740G .3, 890G 0", P: "110S -.4, 250L -.4, 330O 0, 425L 0, 520O .7, 565L .7, 740G -.3, 890G 0" },
  }), { tron: true }),
  ve: { outline: V.outline + NGOAC.phu(2), "outline-duo": V["outline-duo"] + NGOAC.phu(1), fill: khoet(NGOAC.lo, V.fill), "fill-duo": V["fill-duo"] + NGOAC.phut(1) },
};
