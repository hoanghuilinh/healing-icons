import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { thanKhien } from "./shield-alert.mjs";
const TICH = "M8.6627 13L10.808 15L15.3373 9", DUR = 880, T = 300, VE = 415;
export default {
  y: "Khiên thu về sát người rồi đẩy thẳng ra trước mặt và dừng gấp, nét tích bên trong rút đuôi rồi quất vọt ra đóng dấu, cú đóng đẩy khiên lùi lại một nhịp rồi đứng yên",
  spec: spec(DUR, {
    khien: {
      o: "12 12.6667",
      s: `150O .94, 185L .94, ${T}F 1.07, ${VE}L 1.07, ${VE + 90}O .972, ${VE + 110}L .972, 670G 1.008, 790G 1`,
      ty: `150O .4, 185L .4, ${T}F -.4, ${VE}L -.4, ${VE + 90}O .2, ${VE + 110}L .2, 670G -.0667, 790G 0`,
    },
    // Đuôi tích chỉ rút 0,2 để khuỷu vẫn đọc là dấu tích, không thành chữ V.
    tich: {
      o: "10.808 15", up: "khien", d: `150O .2, ${T - 5}L .2, ${VE}F 0`,
      r: `150O -6, ${T - 5}L -6, ${VE}F 3, ${VE + 75}O 6, ${VE + 100}L 6, 670G -1, 790G 0`,
      s: `${T - 5}L 1, ${VE}F 1.08, ${VE + 75}O 1.17, ${VE + 100}L 1.17, 670G .985, 790G 1`,
      tx: `150O -.4667, ${T - 5}L -.4667, ${VE}F 0`, ty: `150O .6, ${T - 5}L .6, ${VE}F 0`,
    },
  }, { tron: true }),
  ve: thanKhien({ lo: netDen("tich", TICH) }, (c, s) => (s === "fill" ? "" : net("tich", TICH, c))),
};
