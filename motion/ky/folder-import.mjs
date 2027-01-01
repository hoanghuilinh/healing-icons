import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doi } from "./focus.mjs";
// Bìa là một đường liền, đầu dưới chạy vào thành thân mũi tên. Nắp là phần trên kể cả tab, bản lề ở góc trên phải; phần dưới là thân. Lúc há nắp thì lòng bìa hở sẵn về bên trái, đúng chỗ mũi tên vào.
const NAP = "M3 9V6.3333C3 4.8605 4.1939 3.6667 5.6667 3.6667H8.1C8.8828 3.6667 9.6259 4.0107 10.1325 4.6073L12.164 7H18.3333C19.8061 7 21 8.1939 21 9.6667", THAN = "M21 9.6667V17C21 18.4728 19.8061 19.6667 18.3333 19.6667H5.6667C4.1939 19.6667 3 18.4728 3 17V14.3333", GOC = "M3 14.3333C3 13.5969 3.5969 13 4.3333 13H5.6";
// Nền nhạt: nắp kéo dài xuống thân, mép trái xiên nối môi nắp với môi thân nên lòng bìa vẫn kín lúc há; lúc nghỉ là một tấm NK.
const NN = NAP + "L19 16L7.3 19.4Z", NT = "M21 9.6667V17C21 18.4728 19.8061 19.6667 18.3333 19.6667H5.6667C4.1939 19.6667 3 18.4728 3 17V15.5L5 9.6667Z", NK = NAP + "V17C21 18.4728 19.8061 19.6667 18.3333 19.6667H5.6667C4.1939 19.6667 3 18.4728 3 17Z";
const DUOI = "V17C22 19.0228 20.356 20.6667 18.3333 20.6667H5.6667C3.644 20.6667 2 19.0228 2 17V", DINH = "V6.3333C2 4.3106 3.644 2.6667 5.6667 2.6667H8.1C9.1773 2.6667 10.1973 3.1387 10.8947 3.96L12.628 6H18.3333C20.356 6 22 7.6439 22 9.6667";
// Bản tô cắt ở y 7,9: cách đỉnh cánh mũi tên 1,1 nên lỗ mũi tên không lọt ra miệng.
const NAPT = "M2.7 7.9C2.3134 7.9 2 7.5866 2 7.2" + DINH + "L21 9.4L20 7.9Z", THANT = "M2.7 7.9H20L22 9.6667" + DUOI + "8.6C2 8.2134 2.3134 7.9 2.7 7.9Z", KIN = "M22 9.6667" + DUOI + "9" + DINH + "Z";
// Thân mũi tên co giãn theo chiều ngang nên nét vẫn dày 2; đuôi tròn là khúc riêng đứng yên.
const DAU = "M8.6667 10L11.6667 13L8.6667 16", C0 = 10.3;
/** nap: góc nắp há (độ), từ mốc khep (ms) trở đi phải kín; mui: quãng đầu mũi tên đi tới (lùi quá 3,6 thì cánh dưới dính vách trái); root: cả bìa. */
export const ngoam = (dur, khep, { nap, mui, root }) => {
  const k = (+khep + 4).toFixed(1), dong = `0L 0, 3L 0, 4L 1, ${k}L 1, ${+k + 1}L 0`, can = (x) => ({ o: `${x} 13`, sx: doi(mui, (v) => 1 + v / (C0 - x)) });
  return spec(dur, {
    root, nap: { o: "21 9.6667", r: nap }, napn: { o: "21 9.6667", r: nap, op: dong }, napt: { o: "20.3333 8.3333", r: nap, op: dong }, thant: { o: "12 20.6667", op: dong }, kin: { o: "12 20.6667", op: `0L 1, 3L 1, 4L 0, ${k}L 0, ${+k + 1}L 1` },
    mui: { o: "11.6667 13", tx: mui }, can: can(5), cand: can(2.5),
  }, { tron: true });
};
const DUR = 900;
export default {
  y: "Thư mục nhún thấp rồi há toang nắp, mũi tên thụt lùi ra sát mép, phóng vút vào tận vách trong làm cả bìa giật tới, nắp sập phập xuống sau lưng nó, bìa bẹp một cái rồi mũi tên bật lùi về giữa lòng bìa",
  spec: ngoam(DUR, 383.3, {
    nap: "185O 19, 250L 19, 383.3F 0", mui: "165S -3.2, 217L -3.2, 316F 1.8, 347L 6.9, 455L 6.9, 650G -.7, 800G 0",
    root: { o: "12 20.6667", tx: "347L 0, 430O 1, 600G -.25, 760G 0", ty: "150O 1.85, 250L 1.85, 383F 0", sy: "150O .92, 250L .92, 383F 1, 450O .88, 620G 1.03, 780G 1", sx: "150O 1.02, 250L 1.02, 383F 1, 450O 1.04, 620G .99, 780G 1" },
  }),
  ve: {
    outline: net("nap", NAP) + net("than", THAN) + net("than", GOC, 2) + net("can", `M5 13H${C0}`, 2) + net("mui", DAU, 2),
    "outline-duo": mo(0.3, mang("kin", NK, 2), mang("napn", NN, 2, AN), mang("thant", NT, 2, AN)) + net("nap", NAP) + net("than", THAN + GOC.replace("M3 14.3333", "")) + net("can", `M5 13H${C0}`) + net("mui", DAU),
    fill: khoet(netDen("mui", "M-9 13H11.6667") + netDen("mui", DAU), mang("kin", KIN) + mang("napt", NAPT, 1, AN) + mang("thant", THANT, 1, AN), "f"),
    "fill-duo": mo(0.4, mang("kin", KIN, 2), mang("napt", NAPT, 2, AN), mang("thant", THANT, 2, AN)) + net("than", "M1.6667 13H3.6") + net("cand", `M2.5 13H${C0}`) + net("mui", DAU),
  },
};
