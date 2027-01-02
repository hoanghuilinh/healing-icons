import { spec, doc, ghi } from "./_td.mjs";
import { net, mang, mo, khoet, den } from "../ky/_dung.mjs";
const DUR = 1000, RAD = Math.PI / 180;
// Mặt trước ngả ra bằng cách dời mép trên xuống gần đáy (không co cả mảng) rồi nghiêng xiên quanh đáy, nên nét luôn dày 2. Cả bìa lật trên góc đáy bo tròn, góc đó lăn trên mặt bàn chứ không trượt.
const ha = doc("ty", "150O -.5, 185L -.5, 400O 4, 480L 4, 635F -.3, 735O .7, 860G 0", DUR), xien = doc("k", "185L 0, 400O -10, 480L -10, 635F 0", DUR);
const nga = doc("r", "150O 3.5, 185L 3.5, 410O -20, 470L -20, 635F 0, 735O 4, 880G 0", DUR);
// Cạnh phải của lưng dừng đúng chỗ nó gặp góc bo trên phải của mặt trước (bán kính 2,667), tính cả đầu tròn bị kéo theo tỉ lệ: không thò vào khoang, không hở khấc.
const R = 2.6667, dai = (t) => { const lech = Math.tan(-xien(t) * RAD) * (10.8 - ha(t)), x = Math.max(0, R - Math.max(0, lech)); return (11.6667 + ha(t) - Math.sqrt(R * R - x * x) - 8.3333 + 1 - Math.min(0.35, Math.max(0, lech) * 1.5)) / 4.792; };
const k = (them) => ({ o: "12 21.3333", k: ghi(xien, DUR), ...them });
// Mặt trước chẻ ngang thành ba: nửa trên, hai cạnh đứng, nửa dưới; khi há thì nửa trên tụt xuống, chỉ hai cạnh đứng ngắn lại. "canh": cạnh phải của lưng, dài ngắn theo mép trên mặt trước để không thò vào trong; cạnh trái của lưng dài sẵn tới góc đáy, lúc nghỉ nằm khuất sau mặt trước.
const LUNG = "M5.6667 20.3333A2.6667 2.6667 0 0 1 3 17.6667V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667h2.6013a2.6667 2.6667 0 0 1 2.08.9973l.804 1.0027h7.1813a2.6667 2.6667 0 0 1 2.6667 2.6667v.7", CANH = "M21 8.3333V12.1253";
const LUNGT = "M22 9.0333H20V8.3333C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152a1 1 0 0 1-.78-.3747l-.804-1.0027a1.6533 1.6533 0 0 0-1.3-.6227H5.6667C4.748 4.6667 4 5.4147 4 6.3333v11.3333a1.6667 1.6667 0 0 0 1.6667 1.6667v2A3.6667 3.6667 0 0 1 2 17.6667V6.3333A3.6707 3.6707 0 0 1 5.6667 2.6667h2.6013c1.1173 0 2.16.5 2.86 1.372l.504.628h6.7013a3.6707 3.6707 0 0 1 3.6667 3.6667Z";
const LUNGD = "M5.6667 2.6667A3.6667 3.6667 0 0 0 2 6.3333V8.6667L2.13 10.5V17.6667A3.5333 3.5333 0 0 0 5.6667 21.2H18.3333A3.5333 3.5333 0 0 0 21.87 17.6667V10.5L22 8.6667V8.3333A3.6667 3.6667 0 0 0 18.3333 4.6667H11.632l-.504-.6293A3.6667 3.6667 0 0 0 8.268 2.6667z";
const TREN = "M3 11.6667A2.6667 2.6667 0 0 1 5.6667 9H18.3333A2.6667 2.6667 0 0 1 21 11.6667", GIUA = "M3 11.6667V17.6667M21 11.6667V17.6667", DUOI = "M3 17.6667A2.6667 2.6667 0 0 0 5.6667 20.3333H18.3333A2.6667 2.6667 0 0 0 21 17.6667";
const TRENT = "M2 13.2V11.6667A3.6667 3.6667 0 0 1 5.6667 8H18.3333A3.6667 3.6667 0 0 1 22 11.6667V13.2Z", GIUAT = "M2 11.6667H22V17.6667H2Z", DUOIT = "M2 16.3H22V17.6667A3.6667 3.6667 0 0 1 18.3333 21.3333H5.6667A3.6667 3.6667 0 0 1 2 17.6667Z", TREND = "M2 8.6667H22V13.2H2Z";
const truoc = net("giua", GIUA) + net("tren", TREN) + net("duoi", DUOI);
export default {
  y: "Cả bìa bị hất ngửa chống lên góc đáy trái, mặt trước văng ra há toang miệng, rồi úp mạnh về, mặt trước đóng phập, nhấc gót một cái rồi nằm yên",
  spec: spec(DUR, {
    root: { o: "5.6667 17.6667", r: ghi(nga, DUR), tx: ghi((t) => 3.6667 * nga(t) * RAD, DUR), ty: ghi((t) => { const r = nga(t) * RAD; return r > 0 ? -12.6667 * Math.sin(r) : 0; }, DUR) },
    tren: k({ ty: ghi(ha, DUR), tx: ghi((t) => Math.tan(xien(t) * RAD) * ha(t), DUR) }),
    giua: { o: "12 17.6667", k: ghi(xien, DUR), tx: ghi((t) => -3.6667 * Math.tan(xien(t) * RAD), DUR), sy: ghi((t) => 1 - ha(t) / 6, DUR) },
    duoi: k(),
    lung: { o: "12 12" },
    canh: { o: "21 8.3333", sy: ghi(dai, DUR) },
  }, { tron: true }),
  ve: {
    outline: net("canh", CANH, 2) + net("lung", LUNG, 2) + truoc,
    "outline-duo": mo(0.3, mang("tren", `${TREN}V13.2H3Z`, 2), mang("giua", "M3 11.6667H21V17.6667H3Z", 2), mang("duoi", DUOI.replace("M3 17.6667", "M3 16.3V17.6667") + "V16.3Z", 2)) + net("canh", CANH) + net("lung", LUNG) + truoc,
    fill: mang("canh", "M20 8.3333H22V12.1253A1 1 0 0 1 20 12.1253Z", 2) + mang("lung", LUNGT, 2) + mang("tren", TRENT) + mang("giua", GIUAT) + mang("duoi", DUOIT),
    "fill-duo": mo(0.4, mang("tren", TREND, 2), mang("giua", GIUAT, 2), mang("duoi", DUOIT, 2)) + khoet(den("tren", TREND) + den("giua", GIUAT) + den("duoi", DUOIT), mang("lung", LUNGD)),
  },
};
