import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { VIEN, TAM } from "./octagon-check.mjs";
// ===== Dấu hỏi là móc cẩu, biển là món hàng, chấm là viên bi để quên trên sàn =====
const MOC = "M9.2333 8.8253c.5173-1.4093 1.7253-1.9893 2.9067-1.9893 1.1933 0 2.424.8507 2.424 2.4107 0 2.3787-2.4213 1.9573-2.7947 4.0867", CHAM = "M11.7213 15.4227c-.7347 0-1.3333.5987-1.3333 1.3333s.5987 1.3333 1.3333 1.3333 1.3333-.5987 1.3333-1.3333-.5987-1.3333-1.3333-1.3333Z";
/** bien, moc, cham: mốc của biển, móc và chấm, đều tính theo mặt đất. Lòng móc cách nóc biển 1,84 lúc nghỉ. */
export const mocCau = (dur, { bien, moc, cham }) => {
  const ruot = (c) => net("moc", MOC, c) + mang("cham", CHAM, c);
  return {
    spec: spec(dur, { bien: { o: "12 4", ...bien }, moc: { o: "12 7", ...moc }, cham: { o: "11.72 18.09", ...cham } }, { tron: true }),
    ve: { outline: net("bien", VIEN) + ruot(2), "outline-duo": mang("bien", VIEN, 2, 'opacity=".3"') + net("bien", VIEN) + ruot(1), fill: khoet(netDen("moc", MOC) + den("cham", CHAM), mang("bien", TAM)), "fill-duo": mang("bien", TAM, 2, 'opacity=".4"') + ruot(1) },
  };
};
export default {
  y: "Móc cẩu: dấu hỏi hạ xuống một chút rồi giật lên móc vào nóc biển, nhấc cả tấm biển nặng nghiêng khỏi chỗ, chấm bị bỏ lại trên sàn, rồi buông cho biển rơi phịch xuống, chấm bị dộng bẹp, nẩy bật lên sát móc rồi cả hai về chỗ",
  ...mocCau(900, {
    bien: { ty: "215L 0, 345S -1.45, 430L -1.45, 560F 1.5, 690S -.3, 810S 0", r: "215L 0, 345S -7, 430L -7, 560F 2.5, 690S -.6, 810S 0" },
    moc: { ty: "115S .6, 145L .6, 212S -.9, 345S -2.4, 430L -2.4, 560F .55, 700S -.25, 825S 0", r: "115S 3, 145L 3, 345S -8, 430L -8, 560F 3, 700S -1, 825S 0" },
    cham: { ty: "115S .2, 145L .2, 250S 0, 350S -.7, 430L -.7, 560F 1.4, 660O -.35, 790F .1, 850S 0", sy: "555L 1, 600O .85, 660S 1.05, 790S 1", sx: "555L 1, 600O 1.12, 660S .97, 790S 1" },
  }),
};
