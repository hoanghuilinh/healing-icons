import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// ===== Cửa sổ là máy bắn đá: chốt quay ở giữa mép trái, mũi tên nằm ở đầu cần bên phải =====
const CUA = "M21.6667 10.3333V6.3333C21.6667 4.8667 20.4733 3.6667 19 3.6667H5C3.5267 3.6667 2.3333 4.8667 2.3333 6.3333V17.6667C2.3333 19.1333 3.5267 20.3333 5 20.3333H11.8955M2.3333 10.3333H21.6667";
const cham = (x, y) => `M${x} ${y + 1.3333}a1.3333 1.3333 0 1 0 0-2.6667 1.3333 1.3333 0 0 0 0 2.6667Z`;
const C1 = "M5.6667 8C6.2187 8 6.6667 7.5467 6.6667 7 6.6667 6.4533 6.2187 6 5.6667 6 5.1147 6 4.6667 6.4533 4.6667 7 4.6667 7.5467 5.1147 8 5.6667 8Z", C2 = "M9 8C9.552 8 10 7.5467 10 7 10 6.4533 9.552 6 9 6 8.448 6 8 6.4533 8 7 8 7.5467 8.448 8 9 8Z";
const NGOAI = "M11.8941 19.3333H5C4.0813 19.3333 3.3333 18.5865 3.3333 17.6667V10.6667H22.6667V6.3333C22.6667 4.3067 21.0227 2.6667 19 2.6667H5C2.9773 2.6667 1.3333 4.3067 1.3333 6.3333V17.6667C1.3333 19.6933 2.9773 21.3333 5 21.3333H11.8941C12.4461 21.3333 12.8941 20.8803 12.8941 20.3333 12.8941 19.7864 12.4461 19.3333 11.8941 19.3333Z";
const DAU = "M19.0001 2.6667H5.0001C2.978 2.6667 1.3335 4.3112 1.3335 6.3333V9.3333H22.6668V6.3333C22.6668 4.3112 21.0223 2.6667 19.0001 2.6667Z", THAN = "M1.3335 9.3333H22.6668V17.6667C22.6668 19.6915 21.0251 21.3333 19.0001 21.3333H5.0001C2.9752 21.3333 1.3335 19.6915 1.3335 17.6667Z";
// Bản trong khung mũi bay gần, góc dưới phải vát theo thân mũi (lúc nghỉ nằm trọn trong khe khoét) để không sót một mẩu nền bên kia mũi.
const THAN_VAT = "M1.3335 9.3333H22.6668V14.5L15.8335 21.3333H5.0001C2.9752 21.3333 1.3335 19.6915 1.3335 17.6667Z";
const MUI = "M21.6667 20.3333V15.6667H17M21.3333 16L15.6667 21.6667";
/** cua: mốc của cửa sổ (r quanh giữa mép trái, tx, ty); ten: mốc mũi tên (tx, ty, r quanh giữa mũi tên); c1, c2: hai chấm trượt dọc thanh tiêu đề. */
export const banDa = (dur, { cua, ten, c1, c2 }, than = THAN) => ({
  spec: spec(dur, { cua: { o: "2.3333 12", ...cua }, c1: { o: "5.6667 7", up: "cua", tx: c1 }, c2: { o: "9 7", up: "cua", tx: c2 }, ten: { o: "19 18", ...ten } }, { tron: true }),
  ve: {
    outline: net("cua", CUA) + mang("c1", C1) + mang("c2", C2) + net("ten", MUI, 2),
    "outline-duo": mang("cua", "M2.3333 6.3333C2.3333 4.8667 3.5272 3.6667 5 3.6667H19C20.4728 3.6667 21.6667 4.8667 21.6667 6.3333V10.3333H2.3333V6.3333Z", 2, 'opacity=".3"') + net("cua", CUA) + mang("c1", C1) + mang("c2", C2) + net("ten", MUI),
    fill: khoet(den("c1", cham(5.3333, 6.6667)) + den("c2", cham(9.3333, 6.6667)), mang("cua", NGOAI), "f") + net("ten", MUI, 2),
    "fill-duo": khoet(netDen("ten", MUI, 6), mang("cua", than, 2, 'opacity=".4"'), "t") + khoet(den("c1", cham(4.6668, 6)) + den("c2", cham(8.6668, 6)), mang("cua", DAU), "f") + net("ten", MUI),
  },
});
export default {
  y: "Máy bắn đá: cửa sổ chúi đầu cần bên phải xuống ép mũi tên lùi vào góc, rồi hất phắt bên phải lên, mũi tên bị bắn vọt ra khỏi góc hở, hai chấm trên thanh tiêu đề trượt dồn theo đà, mũi tên rơi trở lại làm cửa sổ chúi xuống một nhịp rồi nằm phẳng",
  ...banDa(880, {
    cua: { r: "150S 2.4, 195L 2.4, 360G -8, 450L -8, 640S 1.6, 790S 0", tx: "150S .3, 195L .3, 360G .1, 450L .1, 640S 0", ty: "150S -.3, 195L -.3, 360G .15, 450L .15, 640S 0" },
    ten: { tx: "150S -1, 200L -1, 380G .6, 455L .6, 650S -.3, 800S 0", ty: "150S 1, 200L 1, 380G -4.2, 455L -4.2, 650S .5, 800S 0", r: "150S 4, 200L 4, 355S -18, 455L -18, 650S 0" },
    c1: "195L 0, 330S -.4, 470S 1.1, 690S -.3, 810S 0", c2: "195L 0, 330S -.5, 470S 1.9, 690S -.4, 820S 0",
  }, THAN_VAT),
};
