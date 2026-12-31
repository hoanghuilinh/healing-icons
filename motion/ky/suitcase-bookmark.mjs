import { spec, mang, den } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
import { vali } from "./suitcase-refresh.mjs";
const D = dai(20, 13.6667), DUR = 880, T = 330;
// Khoảng hở phụ đi nửa đường giữa vali và đầu dải, để góc khuyết của vali nối vào khoảng hở của dải không gãy bậc.
const HO = D.ho + den("hom", "M18.3333 10.8267A4.1733 4.1733 0 0 0 14.16 15V26.6667H26.6667V10.8267z");
export default {
  y: "Dải đánh dấu cuộn đuôi rụt lên rồi thả tuột xuống, sức nặng của nó kéo vali sệ xuống khỏi quai xách làm hai chân quai căng dài, rồi dải co lên và vali nẩy về",
  spec: spec(DUR, {
    // [lúc, đường cong, đầu dải, đuôi]. Đầu nét vai phải ở ngay trên dải nên đầu dải chỉ nhấc 0,3; lúc vali sệ thì cả dải xuống theo. Đáy dải ở 17,5 nên còn chỗ thả thêm 0,38. Mép phải chạm 24: giữ lùi vào 0,12.
    ...D.bp(DUR, [[0, "L", 0, 0], [150, "O", -0.4, -2.9333], [185, "L", -0.4, -2.9333], [T, "F", -0.4, 0.48], [T + 105, "O", 0.8, 0.5067], [T + 145, "L", 0.8, 0.5067], [T + 285, "G", -0.16, -1], [T + 430, "G", 0, 0]], "2L -.16, 878.6L -.16, 879.3L 0"),
    than: { o: "12 5.3333", ty: `${T}L 0, ${T + 110}O 1.5333, ${T + 145}L 1.5333, ${T + 290}G -.2933, ${T + 420}G 0` },
    hom: { o: "12 5.3333", ty: `150O -.2, 185L -.2, ${T}F -.2, ${T + 107}O 1.16, ${T + 145}L 1.16, ${T + 288}G -.2267, ${T + 425}G 0` },
    quai: { o: "12 5.3333", ty: `${T}L 0, ${T + 110}O .2, ${T + 150}L .2, ${T + 320}G -.4, ${T + 450}G 0` },
  }, { tron: true }),
  // Fill: chân quai của hình gốc chỉ dài tới 5,5 và bo tròn đầu; thêm đoạn chân khuất trong lòng vali để lúc sệ hai chân không thắt lại.
  ve: ((v) => ({ ...v, fill: mang("quai", "M7.3333 6.3333H9.3333V9.3333H7.3333zM14.6667 6.3333H16.6667V9.3333H14.6667z") + v.fill }))(vali({
    mep: [9.6667, 13], ho: HO,
    nen: "M14 15C14 12.6107 15.944 10.6667 18.3333 10.6667H21.6667L21.3333 9C21.3333 7.5267 20.14 6.3333 18.6667 6.3333H5C3.5267 6.3333 2.3333 7.5267 2.3333 9V17.3333C2.3333 18.8067 3.5267 20 5 20L14 20.3333V15Z",
    to: "M14 21.3333V15C14 12.6088 15.9421 10.6667 18.3333 10.6667H21.6667C22.0108 10.6667 22.3456 10.7069 22.6667 10.7829V",
  }, D.ve)),
};
