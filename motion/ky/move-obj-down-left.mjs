import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { hinhTheo, vatTheo, veTheo } from "./follow-obj-down.mjs";
export const H = hinhTheo([-1, 1], true);
/** Mũi tên là dây kéo, ô vuông là tảng đá. */
export const keoI = (dur, ten, vat) => spec(dur, { ...nhe(tenKeo(dur, H.ten, ten)), ...vatTheo(dur, H, vat) }, { tron: true });
export default {
  y: "Ô vuông là tảng đá nặng: mũi tên lùi đuôi móc vào đá rồi gồng kéo, thân căng dài ra, đá chỉ nghiêng lên ì ạch rồi ngồi phịch lại, mũi tên kéo phát nữa dài hơn, đá bật khỏi chỗ trượt ào xuống suýt đâm vào đuôi mũi tên đang văng đi",
  spec: keoI(980, {
    mui: "105S -.9, 120L -.9, 215O 1.3, 265S .5, 375S 2.5, 385L 2.5, 465O 3.2, 575L 3.2, 770G -.3, 910G 0", duoi: "105S -1.85, 130L -1.85, 215O -1.5, 265S -1.85, 375S -.9, 385L -.9, 465O 3.7, 575L 3.7, 780G -.3, 920G 0", cup: "120L 0, 215O 9, 265S 3, 375S 12, 390L 12, 470O 0",
  }, { doc: "130L 0, 215O .35, 265S 0, 375S .95, 393L .95, 515O 5.2, 560L 5.2, 755G -.5, 910G 0", r: "130L 0, 215O 7, 265S -1, 375S 13, 390L 13, 490O -11, 560L -9, 755G 3, 900G 0" }),
  ve: veTheo(H),
};
