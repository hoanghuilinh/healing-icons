import { spec, net, mang, mo } from "./_dung.mjs";
import { KHAY, KHAYT, KHAYD, KHED, hop, nguoc } from "./archive-bookmark.mjs";
const TRAI = "M6 2.75H4.75C3.645 2.75 2.75 3.645 2.75 4.75V10.25", PHAI = "M12 2.75H13.25C14.355 2.75 15.25 3.645 15.25 4.75V10.25";
const TEN = "M9 8.25V2.75M11.5 5.75L9 8.25L6.5 5.75", TEND = "M9 9.25V4.25M11.5 6.75L9 9.25L6.5 6.75";
// Fill Duo: tấm nắp là hai cánh chồng nhau ở giữa, cùng xiên ra hai bên quanh chân (miệng hộp loe ra như hai nét ở các bản kia), nên không hở khe ở giữa.
const CT = "M11 2H4.75A2.75 2.75 0 0 0 2 4.75V11a.75.75 0 0 0 .75.75H11z", CP = "M7 2H13.25A2.75 2.75 0 0 1 16 4.75V11a.75.75 0 0 1-.75.75H7z";
const T = 350, { khay, nap, napd } = hop(T);
const ten = (o, c, s) => ({ o, ty: `180O -1.5, 225G -1.5, ${T}F ${c}, ${T + 90}O ${s}, ${T + 135}G ${s}, ${T + 295}G -.35, ${T + 435}G 0`, sy: `180O .8, 225G .8, ${T}F 1.03, ${T + 90}O .94, ${T + 290}G 1` });
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi tuột vào khe hộp, khay lún nặng xuống, hai cánh nắp bật hé ra hai bên rồi khép lại",
  spec: spec(900, {
    ten: ten("9 8.25", 1.25, 2.4), tend: ten("9 9.25", 1.7, 2.8),
    khay, trai: nap, phai: { o: "15.25 10.25", ty: nap.ty, tx: nguoc(nap.tx), r: nguoc(nap.r) },
    traid: napd, phaid: { o: "15.25 11", ty: napd.ty, tx: nguoc(napd.tx), k: nap.r },
  }, { tron: true }),
  ve: {
    outline: net("trai", TRAI) + net("phai", PHAI) + net("khay", KHAY) + net("ten", TEN, 2),
    "outline-duo": mang("khay", KHAY, 2, 'opacity=".3"') + net("trai", TRAI) + net("phai", PHAI) + net("khay", KHAY) + net("ten", TEN),
    fill: net("trai", TRAI) + net("phai", PHAI) + mang("khay", KHAYT) + net("ten", TEN, 2),
    "fill-duo": mo(0.4, mang("traid", CT, 2), mang("phaid", CP, 2), mang("khay", KHED, 2)) + mang("khay", KHAYD) + net("tend", TEND),
  },
};
