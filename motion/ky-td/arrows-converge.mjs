import { spec } from "./_td.mjs";
import goc, { nuaKhung, longKhung } from "../ky/arrows-converge.mjs";
import { yenNghi } from "../ky/arrow-trend-down.mjs";
const DUR = 1150, VAO = "230S -1.2, 245L -1.2, 440S 0, 445L 0, 740L 0, 810O -.3, 960S 0";
export default {
  y: "Hai đầu mũi tên lùi vòng qua góc lên lưng chừng hai cạnh bên, khung bè ra lấy sức, rồi cả hai phóng vòng xuống đập vào nhau như vỗ tay, cú đập hất cả khung nhảy khỏi chỗ, hai đầu vẫn ép sát, rơi phịch xuống đất thì hai đầu mới bật rời ra",
  spec: spec(DUR, {
    root: { o: "12 22.3", ty: "230S 1.4, 245L 1.4, 445F .2, 590O -6.2, 740F .5, 800O .7, 940S 0", sy: "230S .94, 245L .94, 445F 1, 560O 1.07, 740F 1, 795O .88, 960S 1", sx: "230S 1.03, 245L 1.03, 445F 1, 560O .96, 740F 1, 795O 1.07, 960S 1" },
    yen: yenNghi(DUR), ...longKhung(DUR, VAO, "0L 1, 30L 1, 130S 0, 445L 0, 530O 1"),
    ...nuaKhung(DUR, "a", { mui: "250S -10.9, 256L -10.9, 312F -9, 420L -1.95, 445L .5, 730L .4, 810O -.6, 980S 0", vao: VAO, cup: "250S -5, 445S 7, 500O -12, 600S -6, 740L -6, 810O 8, 970S 0" }),
    ...nuaKhung(DUR, "b", { mui: "264S -10.9, 268L -10.9, 312F -9, 420L -1.95, 445L .5, 730L .4, 810O -.6, 980S 0", vao: VAO, cup: "264S -5, 445S 7, 500O -12, 600S -6, 740L -6, 810O 8, 970S 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
