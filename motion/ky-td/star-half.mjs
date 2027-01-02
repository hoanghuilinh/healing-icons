import { spec } from "./_td.mjs";
import { mang, AN } from "../ky/_dung.mjs";
import goc from "../ky/star-half.mjs";
const DUR = 940, A = 20, B = 753, o = "12 17.58";
// Đổi sang hai nửa rời rồi đổi về: bên tắt ghi sớm 1 ms (spec tự dời lùi 1 ms), nên hai lớp nhạt của Fill Duo không có lúc chồng lên nhau mà sẫm đi.
const NGHI = `0L 1, ${A - 1}L 1, ${A - 0.4}L 0, ${B}L 0, ${B + 0.6}L 1`, HIEN = `0L 0, ${A}L 0, ${A + 0.6}L 1, ${B - 1}L 1, ${B - 0.4}L 0`;
// Hai nửa soi gương nhau: mở ra quanh chân như hai cánh cửa, rồi sập vào mỗi lúc một nhanh.
const MO = 150, DAP = 520, xa = (k) => `${MO}L 0, 290S ${1.9 * k}, 390S ${2.4 * k}, ${DAP}F 0`, nga = (k) => `${MO}L 0, 290S ${10 * k}, 380S ${13 * k}, ${DAP}F 0`;
const T = { o, tx: xa(-1), r: nga(-1) }, P = { o, tx: xa(1), r: nga(1) };
export default {
  y: "Ngôi sao bóp dẹt lại lấy đà rồi bật mở làm đôi như hai cánh cửa, chân còn gần nhau mà hai bên ngả toang ra ngoài khung, rồi cùng sập vào đập khớp, cả sao bẹp lại, nảy rộng ra một nhịp và yên",
  spec: spec(DUR, {
    root: { o: "12 12.5333", sx: `110S .9, ${MO + 60}S 1, ${DAP}L 1, ${DAP + 55}O .86, ${DAP + 165}S 1.08, ${DAP + 280}S 1`, sy: `110S 1.06, ${MO + 60}S 1, ${DAP}L 1, ${DAP + 55}O 1.1, ${DAP + 165}S .96, ${DAP + 280}S 1` },
    yen: { o, op: NGHI }, trai: T, phai: P, trait: { ...T, op: HIEN }, phait: { ...P, op: HIEN },
    // Dải lót mối ghép chỉ có lúc hai nửa còn khít.
    noi: { o, tx: `0L -.5333, 20L -.5333, 90S 0, ${DAP + 200}L 0, 805S -.4667`, op: `0L 0, ${A}L 0, ${A + 0.6}L 1, ${MO}L 1, ${MO + 0.6}L 0, ${DAP}L 0, ${DAP + 0.6}L 1, 820L 1, 821L 0` },
    // Cạnh đứng của nửa rỗng bản Fill: dày lên từ vết cắt lúc hai nửa tách nhau.
    canh: { ...P, sx: `0L .05, ${MO}L .05, ${MO + 60}L 1, ${DAP - 45}L 1, ${DAP}L .05`, op: `0L 0, ${MO}L 0, ${MO + 0.6}L 1, ${DAP}L 1, ${DAP + 0.6}L 0` },
  }, { tron: true }),
  ve: { ...goc.ve, fill: goc.ve.fill + mang("canh", "M12 3L14 5.5V18.9L12 17.8Z", 1, AN) },
};
