import { spec, net } from "./_dung.mjs";
import { CHAM, veNgoac } from "./brackets-curly-dots.mjs";
const TRAI = "M8 20.3333H5C4.264 20.3333 3.6667 19.736 3.6667 19V5C3.6667 4.264 4.264 3.6667 5 3.6667H8", PHAI = "M16 20.3333H19C19.736 20.3333 20.3333 19.736 20.3333 19V5C20.3333 4.264 19.736 3.6667 19 3.6667H16";
/** Hai ngoặc vuông cứng: không cong, không co, chỉ trượt ngang; x dương là kẹp vào giữa. */
export const kep = (moc) => Object.fromEntries([["trai", 1], ["phai", -1]].map(([n, h]) => [n, { o: "12 12", tx: moc.map(([t, e, v]) => `${t}${e} ${+(v * h).toFixed(4)}`).join(", ") }]));
/** Hai chấm ngoài bị thành ngoặc đẩy trượt trên mặt đất; k = 0 bên trái, 2 bên phải. */
export const truot = (k, { tx, sx, sy }) => ({ o: `${k ? 16.6667 : 7.3333} 17.3333`, tx: tx.map(([t, e, v]) => `${t}${e} ${k ? -v : v}`).join(", "), sx, sy });
const DUR = 840, K = 250;
export default {
  y: "Hai ngoặc vuông cứng như hàm ê tô lùi ra lấy đà rồi kẹp sập vào, dồn hai chấm ngoài sát lại, chấm giữa bị kẹp bắn vọt lên, hai ngoặc bật mở ra thì hai chấm ngoài dạt về, chấm giữa rơi xuống đúng khe giữa",
  spec: spec(DUR, {
    ...kep([[130, "S", -1.1], [160, "L", -1.1], [K, "F", 2.4], [K + 25, "O", 2.15], [K + 50, "L", 2.4], [K + 90, "L", 2.4], [K + 215, "O", -1.05], [K + 240, "L", -1.05], [K + 380, "G", 0.2], [K + 480, "G", 0]]),
    c1: truot(0, { tx: [[K - 25, "L", 0], [K, "L", 0.95], [K + 90, "L", 0.95], [K + 215, "O", -0.35], [K + 380, "G", 0.08], [K + 480, "G", 0]], sx: `${K - 25}L 1, ${K + 5}O .84, ${K + 90}L .9, ${K + 180}O 1.12, ${K + 330}G 1`, sy: `${K - 25}L 1, ${K + 5}O 1.16, ${K + 90}L 1.1, ${K + 180}O .9, ${K + 330}G 1` }),
    c3: truot(2, { tx: [[K - 25, "L", 0], [K, "L", 0.95], [K + 90, "L", 0.95], [K + 215, "O", -0.35], [K + 380, "G", 0.08], [K + 480, "G", 0]], sx: `${K - 25}L 1, ${K + 5}O .84, ${K + 90}L .9, ${K + 180}O 1.12, ${K + 330}G 1`, sy: `${K - 25}L 1, ${K + 5}O 1.16, ${K + 90}L 1.1, ${K + 180}O .9, ${K + 330}G 1` }),
    c2: { o: `${CHAM[1]} 17.3333`, ty: `${K - 5}L 0, ${K + 165}O -8, ${K + 330}F 0`, sy: `${K - 5}L 1, ${K + 40}O 1.25, ${K + 165}G 1, ${K + 330}F 1.14, ${K + 380}O .8, ${K + 490}G 1.03, ${K + 560}G 1`, sx: `${K - 5}L 1, ${K + 40}O .86, ${K + 165}G 1, ${K + 330}F .92, ${K + 380}O 1.14, ${K + 490}G .98, ${K + 560}G 1` },
  }, { tron: true }),
  ve: veNgoac((c) => net("trai", TRAI, c) + net("phai", PHAI, c)),
};
