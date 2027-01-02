import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { noi } from "./follow-obj-up.mjs";
import { VO, KHOI, gon } from "./layout-move-to-bottom.mjs";
// Hai nửa vách và chóp mũi nằm trên cùng một đường nên khi mũi đã ghì vào thì cả ba đi như một cánh cửa. Cửa đi tới x = 21,6667 là nhập hẳn vào mép phải.
const T = { chop: [15.6667, 12], canh: [[12.3333, 8.6667], [12.3333, 15.3333]], duoi: [7, 12] };
// Khoang chính kèm khoảng hở quanh mũi (đường của hình gốc), một lỗ khoét đi theo cửa, sát mép thì lấn thêm 0,3 cho khỏi sót rìa.
const LO = "M-40 -20H14.6667V6.7574L17.788 9.8787C18.3547 10.4453 18.6667 11.1987 18.6667 12C18.6667 12.8013 18.3547 13.5547 17.788 14.1213L14.6667 17.2426V44H-40Z";
const LE = "M20.6667 3.0727C21.8578 3.6858 22.6667 4.9248 22.6667 6.3333V17.6667C22.6667 19.0752 21.8578 20.3142 20.6667 20.9273Z";
/** mui, duoi, cup: mũi tên; cua: cửa dời ngang, tối đa 6 (khi mũi ghì thì bằng mui); ca: cả hộp. */
export const cuaKet = (dur, { mui, duoi, cup, cua, ca: { o = "12 12", ...ca } }) => {
  const C = doc("tx", cua, dur), tx = ghi(C, dur);
  // Vào vùng góc bo thì nửa vách ngắn lại theo cung, đầu ngoài không thò ra khỏi góc.
  const nua = (y) => ({ o: `15.6667 ${y}`, tx, sy: ghi((t) => { const x = Math.min(2.6667, Math.max(0, 15.6667 + C(t) - 19)); return 1 - (2.6667 - Math.sqrt(2.6667 ** 2 - x * x)) / 3.6667; }, dur) });
  const vach = (c) => net("vt", "M15.6667 3.6667V7.3333", c) + net("vd", "M15.6667 16.6667V20.3333", c), to = khoet(den("lo", LO), mang("hop", KHOI));
  return {
    do: { C },
    spec: spec(dur, { root: { o, ...ca }, ...nhe({ ...tenKeo(dur, T, { mui, duoi, ...(cup ? { cup } : {}) }), vt: nua(7.3333), vd: nua(16.6667), lo: { o: "15.6667 12", tx: ghi((t) => C(t) + 0.3 * Math.max(0, C(t) - 5), dur) } }) }, { tron: true }),
    ve: noi({
      outline: vach(2) + veTen(T, 2) + net("hop", VO), "outline-duo": mo(0.3, khoet(den("lo", "M-40 -20H16V44H-40Z"), mang("hop", VO, 2))) + vach(1) + veTen(T) + net("hop", VO),
      fill: to + net("hop", VO) + veTen(T, 2), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + to + mang("hop", LE) + veTen(T),
    }, T),
  };
};
export default {
  y: "Đẩy cửa kẹt: mũi tên lùi lấy đà rồi thúc vào vách, vách kẹt cứng chỉ nhích một chút, đuôi vẫn dồn tới làm mũi tên co ngắn lại và đẩy cả hộp nhích theo, rồi vách bung, mũi tên phóng dài ra đẩy vách sập liền vào mép phải, thanh bên biến mất, giữ một nhịp rồi vách bật ra quá một chút đẩy mũi tên về",
  ...gon(cuaKet(920, {
    mui: "115S -1.1, 130L -1.1, 200F 0, 235O .4, 330L .4, 435G 6, 530L 6, 690G -.5, 800S .1, 880S 0", duoi: "115S -.9, 130L -.9, 205F .6, 300O 3.9, 335L 3.9, 455G 5, 530L 5, 705G -.45, 810S .1, 880S 0", cup: "130L 0, 200S 3, 260O -6, 335L -6, 400S 5, 450O -5, 530L -5, 670S 0",
    cua: "197L 0, 235O .4, 330L .4, 435G 6, 530L 6, 690G -.5, 800S .1, 880S 0",
    ca: { tx: "115S -.3, 200S 0, 300S .8, 335L .8, 400S -.3, 430L -.3, 475O 1, 530L 1, 690G -.4, 840S 0" },
  })),
};
