import { spec } from "./_td.mjs";
import goc, { nuaKhung, longKhung } from "../ky/arrows-converge.mjs";
import { yenNghi } from "../ky/arrow-trend-down.mjs";
const DUR = 1070, VAO = "235S 1.2, 275L 1.2, 360S 0, 365L 0, 660L 0, 730O -.3, 880S 0";
export default {
  y: "Hai đầu mũi tên lùi ra hai phía dọc cạnh dưới, cả khung lún bẹp xuống lấy sức, rồi cả hai phóng về đập vào nhau như vỗ tay, cú đập hất cả khung nhảy khỏi chỗ, hai đầu vẫn ép sát, rơi phịch xuống đất thì hai đầu mới bật rời ra",
  spec: spec(DUR, {
    root: { o: "12 22.3", ty: "235S 1.6, 270L 1.6, 365F .2, 510O -6.2, 660F .5, 720O .7, 860S 0", sy: "235S .88, 270L .88, 365F 1, 480O 1.07, 660F 1, 715O .88, 880S 1", sx: "235S 1.05, 270L 1.05, 365F 1, 480O .96, 660F 1, 715O 1.07, 880S 1" },
    yen: yenNghi(DUR), ...longKhung(VAO),
    ...nuaKhung(DUR, "a", { mui: "235S -3.45, 272L -3.45, 365L .5, 650L .4, 730O -.6, 900S 0", vao: VAO, cup: "235L 0, 365S 7, 420O -12, 520S -6, 660L -6, 730O 8, 890S 0" }),
    ...nuaKhung(DUR, "b", { mui: "244S -3.45, 280L -3.45, 365L .5, 650L .4, 730O -.6, 900S 0", vao: VAO, cup: "235L 0, 365S 7, 420O -12, 520S -6, 660L -6, 730O 8, 890S 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
