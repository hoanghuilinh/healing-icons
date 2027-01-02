import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { VO, KHOI, gon } from "./layout-move-to-bottom.mjs";
import { doNhanh } from "./sidebar-left-2.mjs";
// Vách là mép cửa cuốn: đầu trên đứng yên ở nóc, thân co dọc, chân là nửa đĩa riêng nên đầu nét không bẹp. Khoang phải bị miếng che chạy từ sàn lên đúng theo chân vách.
const CAO = 16.6667;
/** cuon: mốc chân vách dời dọc (âm là cuốn lên); ca: cả hộp. */
export const cuaCuon = (dur, { cuon, ca: { o = "12 20.3333", ...ca } }) => {
  const C = doc("tx", cuon, dur), khoang = (d, x, c, mep) => khoet(den("che", `M0 ${mep}H30V60H0Z`) + den("hop", `M-9 -9H${x}V33H-9Z`), mang("hop", d, c));
  const vach = (c) => net("vach", "M15.6667 3.6667V20.3333", c) + mang("chan", "M14.6667 20.3333a1 1 0 0 0 2 0Z", c);
  return {
    spec: spec(dur, { root: { o, ...ca }, ...nhe({ vach: { o: "15.6667 3.6667", sy: ghi((t) => (CAO + C(t)) / CAO, dur) }, chan: { o: "15.6667 20.3333", ty: ghi(C, dur) }, che: { o: "12 21.3333", ty: ghi(C, dur) } }) }, { tron: true }),
    ve: {
      outline: vach(2) + net("hop", VO), "outline-duo": mo(0.3, khoang(VO, 15.6667, 2, 21.3333)) + vach(1) + net("hop", VO),
      fill: khoang(VO, 14.6667, 1, 21.3333) + net("hop", VO), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + khoang(KHOI, 14.6667, 1, 21.3333),
    },
  };
};
export default {
  y: "Cửa cuốn nhà kho: hộp nhún xuống rồi thanh bên bên phải cuốn vọt từ sàn lên quá nửa, hộp được nhấc theo, treo một nhịp, rồi thả rơi mỗi lúc một nhanh, sập sầm xuống sàn làm hộp lún, nẩy hé lên một khe rồi đóng kín",
  ...gon(cuaCuon(900, {
    cuon: `105L 0, 315G -9, 345S -8.5, 400L -8.5, ${doNhanh(400, 560, -8.5, 0)}, 640O -3.4, 660L -3.4, 740F 0`,
    ca: { ty: "105S .8, 125L .8, 315G -1.2, 410L -1.2, 535S 0, 562L 0, 620O 1.4, 720S -.3, 742L -.3, 775O .35, 850S 0" },
  })),
};
