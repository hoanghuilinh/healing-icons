import { spec } from "./_td.mjs";
import goc, { HAI, haiMui } from "../ky/arrow-triangle-line-expand-diagonal.mjs";
const DUR = 1150;
// Bức tường vô hình: lúc bẹp đỉnh đứng yên nên mui = bep + 7,3. Lúc dội về hai đuôi cụng nhau, còn cách khoảng 0,9.
const bat = (tre) => { const t = (a) => a + tre; return {
  mui: `180S -3.6, 205S -3.2, 235S -3.7, ${t(325)}F 6.3, ${t(375)}O 8.5, ${t(405)}L 8.5, ${t(590)}S -1.9, ${t(640)}O -2.7, ${t(800)}S .8, ${t(980)}S 0`,
  duoi: `180S -1.85, 242L -1.85, ${t(350)}F .6, ${t(420)}O 1.2, ${t(590)}F -1.8, ${t(640)}O -1.85, ${t(800)}S .5, ${t(980)}S 0`,
  bep: `235S .4, ${t(325)}F -1.1, ${t(375)}O 1.2, ${t(405)}L 1.2, ${t(560)}S -.5, ${t(700)}S 0`, phinh: `235S 0, ${t(325)}F -.6, ${t(375)}O .7, ${t(405)}L .7, ${t(560)}S -.3, ${t(700)}S 0`,
}; };
export default {
  y: "Hai mũi tên ép chặt lưng vào nhau rồi bắn vọt ra ngoài khung, mỗi đầu tam giác đập vào bức tường vô hình bẹp dí, dội ngược về cụng đuôi vào nhau một cái rồi nẩy ra nằm yên",
  spec: spec(DUR, haiMui(DUR, HAI, [bat(30), bat(0)]), { tron: true }),
  ve: goc.ve,
};
