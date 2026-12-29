import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { thanKhien } from "./shield-alert.mjs";
const TICH = "M6.497 9.75L8.106 11.25L11.503 6.75", DUR = 880, T = 300, VE = 415;
export default {
  y: "Khiên thu về sát người rồi đẩy thẳng ra trước mặt và dừng gấp, nét tích bên trong rút đuôi rồi quất vọt ra đóng dấu, cú đóng đẩy khiên lùi lại một nhịp rồi đứng yên",
  spec: spec(DUR, {
    khien: {
      o: "9 9.5",
      s: `150O .88, 185L .88, ${T}F 1.06, ${VE}L 1.06, ${VE + 90}O .95, ${VE + 110}L .95, 670G 1.012, 790G 1`,
      ty: `150O .6, 185L .6, ${T}F -.3, ${VE}L -.3, ${VE + 90}O .3, ${VE + 110}L .3, 670G -.05, 790G 0`,
    },
    // Đuôi tích chỉ rút 0,27 để khuỷu vẫn đọc là dấu tích, không thành chữ V.
    tich: {
      o: "8.106 11.25", up: "khien", d: `150O .27, ${T - 5}L .27, ${VE}F 0`,
      r: `150O -9, ${T - 5}L -9, ${VE}F 3, ${VE + 75}O 6, ${VE + 100}L 6, 670G -1, 790G 0`,
      s: `${T - 5}L 1, ${VE}F 1.08, ${VE + 75}O 1.17, ${VE + 100}L 1.17, 670G .985, 790G 1`,
      tx: `150O -.35, ${T - 5}L -.35, ${VE}F 0`, ty: `150O .45, ${T - 5}L .45, ${VE}F 0`,
    },
  }, { tron: true }),
  ve: thanKhien({ lo: netDen("tich", TICH) }, (c, s) => (s === "fill" ? "" : net("tich", TICH, c))),
};
