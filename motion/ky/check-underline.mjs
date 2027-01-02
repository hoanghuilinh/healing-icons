import { spec, net, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
const TICH = "M5.3333 10.6667L9.3333 15.6667L18.6413 3.656", GACH = "M3.6667 20.3333H20.3333";
const moc = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k === "o" ? m : k60(m)]));
/** Ngòi bút ký tên. tich: dấu tích (gốc xoay là khuỷu); gach: nét ký, d là phần đuôi phải đã rút (đầu trái đứng yên), tx là cả nét trượt theo đà, r quanh đầu trái. Mốc viết bằng số khung 60 Hz. */
export const ky = (dur, { tich, gach }) => spec(dur, { tich: moc({ o: "9.3333 15.6667", ...tich }), gach: moc({ o: "3.6667 20.3333", ...gach }) });
export default {
  y: "Ký tên: dấu tích nhấc về đầu trái như ngòi bút, gạch chân rụt lại còn một mẩu, khuỷu gõ xuống đúng mẩu đó rồi kéo phăng sang phải, nét ký vụt dài ra theo, dấu tích ngả theo đà tay rồi đứng lại",
  spec: ky(900, {
    tich: {
      tx: "9S -3, 12L -3, 17F -3.2, 19L -3.2, 28O 1.6, 31L 1.6, 42S -.3, 52S 0",
      ty: "9S -.9, 12L -.9, 17F 2.9, 19L 2.9, 24S .6, 29S 0, 52L 0",
      r: "9S -8, 12L -8, 17F -2, 19L -2, 28O 12, 31L 12, 42S -3, 52S 0",
    },
    gach: {
      d: "1L 0, 11S .71, 18L .71, 29O 0",
      tx: "20L 0, 29O 1.9, 32L 1.9, 43S -.4, 52S 0",
      ty: "16L 0, 18O .9, 20L .9, 27S 0", r: "16L 0, 18O 3, 27S 0",
    },
  }),
  ve: {
    outline: net("tich", TICH) + net("gach", GACH, 2), "outline-duo": net("tich", TICH) + net("gach", GACH),
    fill: net("tich", TICH) + net("gach", GACH, 2), "fill-duo": mo(0.4, net("gach", GACH, 2)) + net("tich", TICH),
  },
};
