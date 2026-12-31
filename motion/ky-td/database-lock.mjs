import { spec } from "./_td.mjs";
import { veKhoa, KHOAT, lo } from "../ky/database-lock.mjs";
import { songTru } from "../ky/database-check.mjs";
import { GIAN } from "./database-check.mjs";
const DUR = 1000, T = 500;
export default {
  y: "Khoá nhún rồi bật lên, càng mở toang thả cho ba tầng trụ bung lên giãn rộng như đàn xếp, khoá rơi sập mạnh xuống khoá lại thì cả ba tầng sập khít xuống, dằn một cái rồi nằm yên",
  spec: spec(DUR, {
    khoa: { o: "19 22.6667", ty: `130O .4, 170L .4, 345S -2.6, ${T - 100}L -2.6, ${T}F 0`, tx: `130G 0, 345O 1.8, ${T - 100}L 1.8, ${T}F 0`, r: `130G 0, 345O 9, ${T - 100}L 9, ${T}F 0`, sy: `130O .82, 270O 1.05, 370G 1, ${T}L 1, ${T + 65}O .82, ${T + 220}P 1`, sx: `130O 1.05, 270O .97, 370G 1, ${T}L 1, ${T + 65}O 1.07, ${T + 220}P 1` },
    cang: { o: "21 17", up: "khoa", r: `125G 0, 315P 48, ${T - 155}G 46, ${T}F 0`, ty: `125G 0, 295O -.8, ${T - 155}G -.8, ${T}F 0` },
    ...songTru(DUR, 170, { ...GIAN, tre: 25, giu: 80 }),
  }, { tron: true }),
  // Lỗ thêm đi theo vành dưới: khoá đi xa thì khối mờ Fill Duo vẫn giữ mép khuyết như lúc nghỉ, không lòi vết cắt.
  ve: veKhoa(lo("day", KHOAT, 4)),
};
