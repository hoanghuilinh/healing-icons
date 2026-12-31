import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { VONG, VAI, VAIT, VAID, DAUD } from "./user-short-hair-2.mjs";
// Tóc là cả vòng đầu bị khoét phần mặt; mặt trượt xuống khuất dần là cúi đầu, trượt lên là ngẩng.
const MAT = "M-20 40V10H7.688C7.676 8.8987 8.5667 8 9.6667 8H14.3333C15.4347 8 16.324 8.8987 16.312 10H44V40Z", MATD = "M-20 40V10.2109H6.8937C7.0806 10.2109 7.2288 10.0575 7.2555 9.8725C7.4081 8.8146 8.3194 8 9.4205 8H14.5795C15.6819 8 16.5921 8.8146 16.7445 9.8724C16.7712 10.0575 16.9195 10.2109 17.1063 10.2109H44V40Z";
const toc = mo(".3", khoet(den("mat", MAT), mang("dau", VONG), "t"));
export default {
  y: "Hếch cằm một chút rồi cúi gập đầu chào, mái tóc đinh đổ xuống che quá nửa mặt, còn chừa cằm, vai hạ theo, giữ một nhịp rồi ngẩng phắt lên, hở cả trán, đầu hạ về",
  spec: spec(920, {
    dau: { o: "12 14.6667", ty: "130G -.7, 340G 2.35, 450L 2.35, 625G -1.6, 690L -1.6, 860G 0" },
    mat: { o: "12 8.6667", up: "dau", ty: "130G -.8, 345G 2.4, 450L 2.4, 630G -1.5, 690L -1.5, 860G 0" }, matd: { o: "12 8.6667", up: "dau", ty: "130G -.8, 345G 2.9, 450L 2.9, 630G -1.5, 690L -1.5, 860G 0" },
    vai: { o: "12 22.3333", ty: "130G 0, 340G 1, 450L 1, 625G 0", sy: "130G 1.03, 340G .82, 450L .82, 625G 1.1, 690L 1.1, 860G 1" },
  }, { tron: true }),
  ve: {
    outline: toc + net("dau", VONG) + net("vai", VAI, 2),
    "outline-duo": mang("dau", VONG, 2, 'opacity=".3"') + toc + net("dau", VONG) + net("vai", VAI),
    fill: net("dau", VONG) + mang("vai", VAIT, 2) + toc,
    "fill-duo": mang("vai", VAID, 2, 'opacity=".4"') + mang("dau", DAUD, 2, 'opacity=".4"') + khoet(den("matd", MATD), mang("dau", DAUD), "t"),
  },
};
