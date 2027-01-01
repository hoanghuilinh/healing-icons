import { spec } from "./_td.mjs";
import { HINH as GOC, TEN, sauDo, veSau } from "../ky/arrow-right-from-line.mjs";
import { vachVong } from "../ky/arrow-down-to-line.mjs";
const HINH = { ...GOC, toi: 21.5 }, DUR = 1150;
const MOC = [["133.333S", -1.4, -4, 0], ["283.333G", 1.8, -2.5, 0], ["300L", 1.8, -2.4, 0], ["383.333S", 1.8, -0.6, 3.2], ["416.667L", 1.8, -0.6, 3.2], ["500S", 4.4, -0.6, 0], ["566.667O", 5.8, -0.6, 0], ["683.333S", 5.8, 1.8, 5], ["750L", 5.8, 1.8, 5], ["866.667S", 2, 0.6, 0], ["966.667O", -0.7, -0.5, 0], ["1083.333S", 0, 0, 0]];
export default {
  y: "Mũi tên bò hẳn hai bước như con sâu đo: đuôi bám vạch kéo vạch oằn ra, gù lưng rút đuôi bước một, rướn đầu dài ngoẵng ra ngoài khung, gù lưng thật cao bước hai, rồi đuối sức duỗi lưng tuột về",
  spec: spec(DUR, {
    ...sauDo(DUR, HINH, MOC, { cup: "133S 0, 283G 10, 300L 10, 383O -7, 416L -7, 500G 12, 566L 12, 665O -9, 750L -9, 930S 3, 1083S 0" }),
    ...vachVong(DUR, HINH.vach, { vong: "133L 0, 283.333G 1.5, 300L 1.6, 375S -1.5, 445S 1, 510S -.7, 580S .4, 650S -.15, 720S 0" }),
  }, { tron: true }),
  ve: veSau(DUR, HINH, TEN, MOC),
};
