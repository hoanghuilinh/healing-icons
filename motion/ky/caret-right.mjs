import { spec } from "./_dung.mjs";
import { DON, hamMoc, hinhTam, tamGiac, veTam } from "./caret-down.mjs";
// Nút phát. bam(D, { lun, tx, mui, sau }, quang): lun là phần thu nhỏ đều về tâm khi bị ấn (.16 là còn .84, âm là phồng), nét vẫn dày 2; mui âm là mũi vươn ra trước, sau dương là cạnh đáy dồn theo mũi.
// Caret lớn hướng khác: truyền hinhTam(H, DON) và tx hay ty của riêng nó trong cung.
export const T = hinhTam(270, DON);
export const bam = (D, { lun, mui = "0L 0", sau = "0L 0", ...cung }, quang, hinh = T) => { const [l, m, s] = [lun, mui, sau].map((v) => hamMoc(v, D)); return spec(D, tamGiac(D, hinh, "t", { o: "12 12", ...cung }, (t) => { const q = l(t), y = 3.5215 * q + s(t); return [[6.7 * q, y], [-6.7 * q, y], [0, -7.043 * q - m(t)]]; }, quang), { tron: true }); };
export default {
  y: "Như nút phát: bị ngón tay ấn lún nhỏ lại một nhịp, nhả ra thì bật phồng lên, mũi vươn trước kéo cả thân chạy tới bên phải rồi dồn thân phanh lại",
  spec: bam(880, {
    lun: "0L 0, 120S .17, 165L .17, 275S -.07, 420S 0", tx: "200L 0, 390S 2.6, 430L 2.6, 715S -.3, 850G 0",
    mui: "190L 0, 300S -.6, 420S .3, 540G 0", sau: "300L 0, 425S 1.5, 590S -.2, 700G 0",
  }, [1, 701]),
  ve: veTam({
    net: "M18.9453 10.8733 8.3813 4.1747c-.888-.5627-2.048.0747-2.048 1.1267V18.7c0 1.0507 1.16 1.6893 2.048 1.1267l10.564-6.7c.8253-.524.8253-1.728 0-2.252Z",
    to: "M19.4813 10.0293 8.916 3.3293c-.72-.456-1.6307-.484-2.3747-.0733-.7453.4107-1.208 1.1933-1.208 2.044V18.6987c0 .8507.4627 1.6347 1.208 2.044.3507.1933.7387.2893 1.1253.2893.4347 0 .8693-.1213 1.2507-.3627l10.564-6.6987c.6787-.4307 1.0827-1.1667 1.0827-1.9707s-.4053-1.54-1.0827-1.9707Z",
  }, "t", { T }),
};
