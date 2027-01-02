import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { noi } from "./follow-obj-up.mjs";
import { VO, KHOI, gon } from "./layout-move-to-bottom.mjs";
// Tấm là một khối chạy theo má phải và kéo dài khuất sang trái, má trái là miếng che cắt nó, lòng tấm (bản viền) là lỗ co giãn ngang. Chỉ một lớp mực nên góc không có gờ. Đuôi mũi tên luôn cách má phải ít nhất 0,62.
const T = { chop: [18.3333, 12], canh: [[15.6667, 14.6667], [15.6667, 9.3333]], duoi: [13.3333, 12] }, KHE = 13.3333 - 10.3333 - 2.62, n4 = (v) => +v.toFixed(4);
/** x1, x2: đường giữa hai má; n: nửa cao; dac: khối đặc, không thì chỉ viền. */
const tam = (x1, x2, n, c, dac = false) => {
  const [a, b, p, q, l, r] = [12 - n, 12 + n, 11 - n, 13 + n, x1 - 1, x2 + 1].map(n4);
  return khoet(den("trai", `M-9 -9H${x1}V${p}A1 1 0 0 0 ${l} ${a}V${b}A1 1 0 0 0 ${x1} ${q}V33H-9Z`) + (dac ? "" : den("long", `M${n4(x1 + 1)} ${n4(a + 1)}H${n4(x2 - 1)}V${n4(b - 1)}H${n4(x1 + 1)}Z`)), mang("phai", `M0 ${p}H${x2}A1 1 0 0 1 ${r} ${a}V${b}A1 1 0 0 1 ${x2} ${q}H0Z`, c), "t");
};
// Bản gốc Fill Duo có đuôi lùi thêm 0,3333: lùi cả nét thân động, đầu nét vẫn nằm dưới chóp.
const lechDuoi = (ve) => ({ ...ve, "fill-duo": ve["fill-duo"].replace(/(data-part="can"[^>]* d="M)18\.3333/, (_, a) => a + "18") });
/** phai, trai: mốc hai má dời ngang; mui, duoi, cup: mũi tên; ca: cả hộp. */
export const sofaGiuong = (dur, { phai, trai, mui, duoi, cup, ca: { o = "12 12", ...ca } }) => {
  const [P, Q, D] = [phai, trai, duoi].map((m) => doc("tx", m, dur)), rong = (t) => 4 + P(t) - Q(t);
  const ve = (c, dac) => tam(6.3333, 10.3333, 4.3333, c, dac);
  return {
    do: { P, Q, D: (t) => Math.max(D(t), P(t) - KHE) },
    spec: spec(dur, { root: { o, ...ca }, ...nhe({
      phai: { o: "10.3333 12", tx: ghi(P, dur) }, trai: { o: "6.3333 12", tx: ghi(Q, dur) }, loi: { o: "6.3333 12", tx: ghi(Q, dur), sx: ghi((t) => rong(t) / 4, dur) }, long: { o: "7.3333 12", tx: ghi(Q, dur), sx: ghi((t) => (rong(t) - 2) / 2, dur) },
      ...tenKeo(dur, T, { mui, duoi: ghi((t) => Math.max(D(t), P(t) - KHE), dur), ...(cup ? { cup } : {}) }),
    }) }, { tron: true }),
    ve: lechDuoi(noi({
      outline: net("hop", VO) + ve(2) + veTen(T, 2), "outline-duo": mo(0.3, khoet(den("loi", "M6.3333 7.6667H10.3333V16.3333H6.3333Z"), mang("hop", VO, 2))) + net("hop", VO) + ve(1) + veTen(T),
      fill: net("hop", VO) + ve(2, true) + veTen(T, 2),
      "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + tam(5.6667, 9.6667, 5, 1, true) + veTen(T, 1, (p, d, x) => net(p, p === "cany" ? "M18.3333 12L13 12" : d, 1, x)),
    }, T)),
  };
};
export default {
  y: "Sofa giường kéo ra hai nấc: tấm nén hẹp lại, bung nấc đầu thúc vào đuôi mũi tên, khựng, rồi bung nấc hai rộng gần gấp đôi, dồn mũi tên ngắn lại và ép sát vách phải làm hộp giật theo, giữ một nhịp rồi tấm gập về, mũi tên duỗi ra",
  ...gon(sofaGiuong(920, {
    phai: "125S -1, 150L -1, 235O 1.1, 320S .8, 335L .8, 430G 2.7, 550L 2.7, 715G -.3, 840S 0", trai: "335L 0, 430G -1.2, 550L -1.2, 715G .2, 840S 0",
    mui: "195L 0, 265O .35, 345L .35, 440G .7, 560L .7, 735G -.7, 870S 0", duoi: "560L 2.32, 735G -.5, 870S 0", cup: "195L 0, 250S -3, 340S 0, 440O -8, 560L -8, 720S 0",
    ca: { tx: "205L 0, 275O .35, 345S .2, 445O 1, 560L 1, 730G -.35, 860S 0" },
  })),
};
