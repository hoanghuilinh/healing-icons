import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { noi } from "./follow-obj-up.mjs";
import { VO, KHOI, gon } from "./layout-move-to-bottom.mjs";
// Vách gãy đôi: nửa trên có bản lề ở nóc, nửa dưới ở sàn, đầu tự do ở giữa. Bản lề trượt dọc nóc, sàn. Khoang chính là lỗ khoét trong tấm đặc, mép trái của lỗ xiên đúng góc nửa vách nên nền khoang trái luôn theo vách.
const T = { chop: [8.3333, 12], canh: [[11.6667, 8.6667], [11.6667, 15.3333]], duoi: [17, 12] };
const RAD = Math.PI / 180, xien = (x, d) => `M${x} ${12 + d * 0.3}V${12 - d * 11}H36V${12 + d * 0.3}Z`;
const LE = "M3.3333 3.0727C2.1422 3.6858 1.3333 4.9248 1.3333 6.3333V17.6667C1.3333 19.0752 2.1422 20.3142 3.3333 20.9273Z";
const TRAI = "M5 2.6667H13V21.3333H5C2.9779 21.3333 1.3333 19.6888 1.3333 17.6667V6.3333C1.3333 4.3112 2.9779 2.6667 5 2.6667Z";
// Khoảng hở quanh mũi, lấy đúng đường của hình gốc, đi theo chóp mũi.
const HO = "M12 19.9094L6.212 14.1213C5.6453 13.5547 5.3333 12.8013 5.3333 12C5.3333 11.1987 5.6453 10.4453 6.212 9.8787L12 4.0906Z";
/** mui, duoi: mốc mũi tên; ban: bản lề hai nửa vách dời ngang; go: góc hai nửa bật (dương là đầu tự do văng sang trái); ca: cả hộp. */
export const cuaDoi = (dur, { mui, duoi, cup, ban, go, ca }) => {
  const G = doc("tx", go, dur), B = doc("tx", ban, dur), h = (f) => ghi(f, dur);
  const cua = (y, d) => ({ o: `8.3333 ${y}`, tx: h(B), r: h((t) => d * G(t)) }), lo = (y, d) => ({ o: `8.3333 ${y}`, tx: h(B), k: h((t) => -d * G(t)) });
  const khoang = (x) => den("lt", xien(x, 1)) + den("ld", xien(x, -1)), to = (hinh) => khoet(khoang(9.3333) + den("chop", HO), hinh);
  const vach = (c) => net("vt", "M8.3333 3.6667V7.3333", c) + net("vd", "M8.3333 16.6667V20.3333", c);
  return {
    do: { G, B },
    spec: spec(dur, { ...(ca ? { root: { o: "12 12", ...ca } } : {}), ...nhe({ ...tenKeo(dur, T, { mui, duoi, ...(cup ? { cup } : {}) }), vt: cua(3.6667, 1), vd: cua(20.3333, -1), lt: lo(3.6667, 1), ld: lo(20.3333, -1) }) }, { tron: true }),
    ve: noi({
      outline: vach(2) + veTen(T, 2) + net("hop", VO), "outline-duo": mo(0.3, khoet(khoang(8), mang("hop", VO, 2))) + vach(1) + veTen(T) + net("hop", VO),
      fill: to(mang("hop", TRAI)) + net("hop", VO) + veTen(T, 2), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + to(mang("hop", TRAI)) + mang("hop", LE) + veTen(T),
    }, T),
  };
};
export default {
  y: "Xông qua cửa quán: mũi tên lùi lấy đà rồi lao sang trái, hai cánh mũi gạt hai nửa vách bật tung về phía trái, cả vách bị dồn tới sát mép hộp, khoang trái hẹp dí lại, giữ một nhịp rồi hai cánh cửa bật trở ra đẩy mũi tên về, lắc nhẹ rồi khép thẳng",
  ...gon(cuaDoi(920, {
    mui: "150S -1.15, 180L -1.15, 300F 1.6, 365O 3.15, 470L 3.15, 620G -.4, 740S .1, 840S 0", duoi: "150S -.9, 185L -.9, 310F 1.4, 375O 2.6, 470L 2.6, 630G -.35, 750S .1, 840S 0", cup: "180L 0, 290S -3, 365S -5, 470S 0",
    ban: "292L 0, 392O -2, 455L -2, 600G .4, 720S -.1, 810S 0", go: "290L 0, 384O 27, 445S 20, 460L 20, 610G -9, 715S 3, 810S 0",
    ca: { tx: "150S .2, 180L .2, 300S 0, 385O -1, 460L -1, 620S .3, 780S 0" },
  })),
};
