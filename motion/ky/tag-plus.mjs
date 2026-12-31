import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { nhanTheo, veNhan } from "./label-3-check.mjs";
import { TAG } from "./tag-minus.mjs";
const YEN = "M13.4013 4.4013L12.7801 3.7798C12.2801 3.2798 11.6014 2.9986 10.8948 2.9986H4.3333C3.5973 2.9986 3 3.5959 3 4.3319V10.8944C3 11.6011 3.2813 12.2799 3.7813 12.7799L11.448 20.4466C12.4893 21.4879 14.1773 21.4879 15.2187 20.4466L20.448 15.2174C20.6696 14.9957 20.836 14.7425 20.9611 14.4749", CONG = "M19 4.3333L19 11M22.3333 7.6667L15.6667 7.6667";
/** Dấu cộng hút nhãn vào rồi bung nở đẩy cả tấm nhãn dạt ra xa, bản trong khung và bản tự do dùng chung. */
export const bungDay = (dur, nhan, cong) => nhanTheo(dur, TAG, { quay: TAG.tam, nhan, bp: { cong: { o: "19 7.6667", deu: 90, ...cong } }, dau: [["cong", CONG]], nghi: [[20.9611, 14.4749], [13.4013, 4.4013]] });
const DUR = 860, T = 215;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ hút tấm nhãn nhích lại gần, rồi bung to xoay một phần tư vòng đẩy cả tấm nhãn dạt chéo ra xa cho tới khi sợi dây căng, dây kéo nhãn trượt về quá chỗ một chút rồi yên",
  spec: spec(DUR, bungDay(DUR,
    { tx: `150S .5, 180L .5, ${T + 125}O -1.5, ${T + 165}L -1.5, ${T + 330}G .4, ${T + 460}G -.1, ${T + 560}G 0`, ty: `150S -.5, 180L -.5, ${T + 125}O .95, ${T + 165}L .95, ${T + 330}G -.4, ${T + 460}G .1, ${T + 560}G 0`, r: `150S -2, 180L -2, ${T + 130}O 9, ${T + 165}L 9, ${T + 335}G -2, ${T + 465}G 0` },
    { r: `150S -32, 180L -32, ${T + 150}S 96, ${T + 330}G 89, ${T + 450}G 90`, s: `150S .82, 180L .82, ${T + 110}O 1.16, ${T + 165}L 1.16, ${T + 330}G .96, ${T + 450}G 1`, tx: `180L 0, ${T + 110}O -.55, ${T + 165}L -.55, ${T + 330}G 0`, ty: `180L 0, ${T + 110}O .3, ${T + 165}L .3, ${T + 330}G 0` },
  ), { tron: true }),
  ve: veNhan(TAG, { yen: YEN, ho: () => netDen("cong", CONG, 6), lo: TAG.lo }, (c) => net("cong", CONG, c)),
};
