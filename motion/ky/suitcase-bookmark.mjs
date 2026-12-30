import { spec, mang, den } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
import { vali } from "./suitcase-refresh.mjs";
const D = dai(15, 10.25), DUR = 880, T = 330;
// Khoảng hở phụ đi nửa đường giữa vali và đầu dải, để góc khuyết của vali nối vào khoảng hở của dải không gãy bậc.
const HO = D.ho + den("hom", "M13.75 8.12A3.13 3.13 0 0 0 10.62 11.25V20H20V8.12z");
export default {
  y: "Dải đánh dấu cuộn đuôi rụt lên rồi thả tuột xuống, sức nặng của nó kéo vali sệ xuống khỏi quai xách làm hai chân quai căng dài, rồi dải co lên và vali nẩy về",
  spec: spec(DUR, {
    // [lúc, đường cong, đầu dải, đuôi]. Đầu nét vai phải ở ngay trên dải nên đầu dải chỉ nhấc 0,3; lúc vali sệ thì cả dải xuống theo. Đáy dải ở 17,5 nên còn chỗ thả thêm 0,38. Mép phải chạm 18: giữ lùi vào 0,12.
    ...D.bp(DUR, [[0, "L", 0, 0], [150, "O", -0.3, -2.2], [185, "L", -0.3, -2.2], [T, "F", -0.3, 0.36], [T + 105, "O", 0.6, 0.38], [T + 145, "L", 0.6, 0.38], [T + 285, "G", -0.12, -0.75], [T + 430, "G", 0, 0]], "2L -.12, 878.6L -.12, 879.3L 0"),
    than: { o: "9 4", ty: `${T}L 0, ${T + 110}O 1.15, ${T + 145}L 1.15, ${T + 290}G -.22, ${T + 420}G 0` },
    hom: { o: "9 4", ty: `150O -.15, 185L -.15, ${T}F -.15, ${T + 107}O .87, ${T + 145}L .87, ${T + 288}G -.17, ${T + 425}G 0` },
    quai: { o: "9 4", ty: `${T}L 0, ${T + 110}O .15, ${T + 150}L .15, ${T + 320}G -.3, ${T + 450}G 0` },
  }, { tron: true }),
  // Fill: chân quai của hình gốc chỉ dài tới 5,5 và bo tròn đầu; thêm đoạn chân khuất trong lòng vali để lúc sệ hai chân không thắt lại.
  ve: ((v) => ({ ...v, fill: mang("quai", "M5.5 4.75H7V7H5.5zM11 4.75H12.5V7H11z") + v.fill }))(vali({
    mep: [7.25, 9.75], ho: HO,
    nen: "M10.5 11.25C10.5 9.458 11.958 8 13.75 8H16.25L16 6.75C16 5.645 15.105 4.75 14 4.75H3.75C2.645 4.75 1.75 5.645 1.75 6.75V13C1.75 14.105 2.645 15 3.75 15L10.5 15.25V11.25Z",
    to: "M10.5 16V11.25C10.5 9.45657 11.9566 8 13.75 8H16.25C16.5081 8 16.7592 8.03016 17 8.08716V",
  }, D.ve)),
};
