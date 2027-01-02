import { doc, ghi } from "../ky-td/_td.mjs";
import { mocTuong, gon } from "./layout-move-to-bottom.mjs";
// Hướng mũi sang phải; vạch nằm sau đuôi mũi nên đuôi móc được vào giữa vạch.
export const HIEN = { ten: { chop: [17.6667, 12], canh: [[14.6667, 15], [14.6667, 9]], duoi: [9.6667, 12] }, tuong: [6.3333, 12], nua: 4.3333 };
/** Vạch bị túm ở giữa: giữa đi trước hai đầu b đơn vị (âm là tụt lại). */
const tum = ([b]) => { const n = HIEN.nua, k = b / 0.75; return [[-n, 0], [-n * 0.55, k], [n * 0.55, k], [n, 0]]; };
const NAC = 0.24, MOC = 3.0833; // đuôi dừng qua tim vạch 0,25 về phía mũi để đầu tròn không lòi ra sau vạch
/** mui: mốc đầu mũi; duoi: đuôi khi tự do; dau: hai đầu vạch dời; cong: giữa vạch đi trước hai đầu; moc: [từ, tới] lúc đuôi móc vào vạch (đuôi chạy đúng theo giữa vạch, tính từ dáng đã làm tròn); ca: cả hộp. */
export const giatVach = (dur, { mui, duoi, cup, dau, cong, moc: [a, b], ca, tam }) => {
  const [Q, D, C] = [duoi, dau, cong].map((m) => doc("tx", m, dur));
  return gon(mocTuong(dur, HIEN, { ten: { mui, duoi: ghi((t) => (t >= a && t <= b ? D(t) + Math.round(C(t) / NAC) * NAC - MOC : Q(t)), dur), cup }, vach: { tx: dau, cong, dang: tum, nac: NAC }, root: { ...(tam ? { o: tam } : {}), ...ca } }));
};
export default {
  y: "Kéo toang thanh bên: mũi tên thò đuôi ra sau móc vào giữa vạch, giật mạnh sang phải, giữa vạch bị lôi đi trước làm vạch cong như cánh cung, hai đầu vạch bật theo sau, khoang trái mở rộng, giữ một nhịp, rồi đuôi buông ra, vạch trượt về quá một chút rồi đứng yên",
  ...giatVach(960, {
    mui: "165S -.7, 195L -.7, 340G 1, 400O 1.05, 520L 1.05, 690S -.3, 820S 0",
    duoi: "165S -3.0833, 520L .7167, 700S -.25, 830S 0", moc: [165, 520],
    cup: "195L 0, 300S -5, 400S 4, 520S 0",
    dau: "205L 0, 290S .85, 385S 4.1, 440S 3.8, 520L 3.8, 720G -.45, 830S .12, 910S 0",
    cong: "195L 0, 265S 1.45, 300S 1.5, 400S -.5, 455S 0, 530L 0, 590S -.9, 700S .5, 800S 0",
    ca: { tx: "195L 0, 300S -.3, 405S .55, 520L .45, 700S -.3, 840S 0" },
  }),
};
