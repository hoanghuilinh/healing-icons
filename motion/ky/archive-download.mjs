import { spec, net, mang, mo } from "./_dung.mjs";
import { KHAY, KHAYT, KHAYD, KHED, hop, nguoc } from "./archive-bookmark.mjs";
const TRAI = "M8 3.6667H6.3333C4.86 3.6667 3.6667 4.86 3.6667 6.3333V13.6667", PHAI = "M16 3.6667H17.6667C19.14 3.6667 20.3333 4.86 20.3333 6.3333V13.6667";
const TEN = "M12 11V3.6667M15.3333 7.6667L12 11L8.6667 7.6667", TEND = "M12 12.3333V5.6667M15.3333 9L12 12.3333L8.6667 9";
// Fill Duo: tấm nắp là hai cánh chồng nhau ở giữa, cùng xiên ra hai bên quanh chân (miệng hộp loe ra như hai nét ở các bản kia), nên không hở khe ở giữa.
const CT = "M14.6667 2.6667H6.3333A3.6667 3.6667 0 0 0 2.6667 6.3333V14.6667a1 1 0 0 0 1 1H14.6667z", CP = "M9.3333 2.6667H17.6667A3.6667 3.6667 0 0 1 21.3333 6.3333V14.6667a1 1 0 0 1-1 1H9.3333z";
const T = 350, { khay, nap, napd } = hop(T);
const ten = (o, c, s) => ({ o, ty: `180O -2, 225G -2, ${T}F ${c}, ${T + 90}O ${s}, ${T + 135}G ${s}, ${T + 295}G -.4667, ${T + 435}G 0`, sy: `180O .8, 225G .8, ${T}F 1.03, ${T + 90}O .94, ${T + 290}G 1` });
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi tuột vào khe hộp, khay lún nặng xuống, hai cánh nắp bật hé ra hai bên rồi khép lại",
  spec: spec(900, {
    ten: ten("12 11", 1.6667, 3.2), tend: ten("12 12.3333", 2.2667, 3.7333),
    khay, trai: nap, phai: { o: "20.3333 13.6667", ty: nap.ty, tx: nguoc(nap.tx), r: nguoc(nap.r) },
    traid: napd, phaid: { o: "20.3333 14.6667", ty: napd.ty, tx: nguoc(napd.tx), k: nap.r },
  }, { tron: true }),
  ve: {
    outline: net("trai", TRAI) + net("phai", PHAI) + net("khay", KHAY) + net("ten", TEN, 2),
    "outline-duo": mang("khay", KHAY, 2, 'opacity=".3"') + net("trai", TRAI) + net("phai", PHAI) + net("khay", KHAY) + net("ten", TEN),
    fill: net("trai", TRAI) + net("phai", PHAI) + mang("khay", KHAYT) + net("ten", TEN, 2),
    "fill-duo": mo(0.4, mang("traid", CT, 2), mang("phaid", CP, 2), mang("khay", KHED, 2)) + mang("khay", KHAYD) + net("tend", TEND),
  },
};
