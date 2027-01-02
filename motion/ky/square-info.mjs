import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { netDen } from "./file.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { oBo } from "./grid-empty-obj-bottom-left.mjs";
// Chữ i là người đứng trong phòng: mắt (chấm), vai (móc và nửa thân trên), chân (nửa thân dưới). Vai trượt dọc trên chân nên người thụp xuống, vươn lên mà nét vẫn dày 2.
const VAI = "M12 14.5V12.3333C12 11.9652 11.7015 11.6667 11.3333 11.6667H10.3333", CHAN = "M12 16.6667V14.3", MAT = "M12 9a1.3333 1.3333 0 0 1 0-2.6667a1.3333 1.3333 0 0 1 0 2.6667Z";
const chu = (c) => net("vai", VAI, c) + net("chan", CHAN, c) + mang("mat", MAT, c);
const CHUD = netDen("vai", VAI) + netDen("chan", CHAN) + den("mat", MAT);
/** nguoi: kênh cả người (gốc ở bàn chân); vai, mat: kênh riêng. Trả các bộ phận. Mốc đếm bằng khung 60 Hz. */
export const nguoiI = ({ nguoi, vai, mat }) => { const K = (o) => gon(Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k60(m)]))); return { ng: { o: "12 16.6667", ...K(nguoi) }, chan: { o: "12 16.6667", up: "ng" }, vai: { o: "12 12.3333", up: "ng", ...K(vai) }, mat: { o: "12 7.6667", up: "ng", ...K(mat) } }; };
/** Bốn style: net2, nen, dac là hàm vẽ hộp (viền, nền Outline Duo, mảng đặc theo màu). */
export const veI = (vien, nen, dac) => ({ outline: vien + chu(2), "outline-duo": mo(0.3, nen) + vien + chu(1), fill: khoet(CHUD, dac(1)), "fill-duo": mo(0.4, dac(2)) + chu(1) });
const O = oBo([3.6667, 3.6667, 20.3333, 20.3333], 2.6667), D = oBo([2.6667, 2.6667, 21.3333, 21.3333], 3.6667);
export default {
  y: "Nhìn trộm: chữ i thụp xuống trốn, lom khom lẻn sang vách phải rồi nhô đầu nghiêng ra ngó, ô nghiêng theo cái nhìn, giật mình thụp lại chạy vụt sang vách trái ngó tiếp, không thấy ai thì đứng thẳng dậy về giữa",
  spec: spec(1000, {
    root: { o: "12 12", r: k60("6S -2, 14L -2, 20S 6, 25L 6, 30S 2, 37S -6, 41L -6, 51S 1.5, 57S 0"), tx: k60("6S -.3, 20S 1, 25L 1, 37S -1, 41L -1, 51S 0") }, h: { o: "12 12" },
    ...nguoiI({
      nguoi: { tx: "6S -.5, 16S 2.7, 25L 2.7, 34S -2.5, 41L -2.5, 51S .3, 57S 0", r: "6S -4, 13S 5, 19S 10, 22S 12, 25L 12, 29S 2, 32S -2, 37S -11, 41L -11, 50S 3, 57S 0" },
      vai: { ty: "6S 1.9, 13L 1.9, 19S -.2, 25L -.2, 28S 1.9, 32L 1.9, 37S -.2, 41L -.2, 46S .5, 53S 0" },
      mat: { ty: "6S 2.6, 13L 2.6, 19S -.3, 25L -.3, 28S 2.6, 32L 2.6, 37S -.3, 41L -.3, 46S .8, 53S 0", tx: "13L 0, 20S .4, 25L .4, 29S 0, 38S -.6, 41L -.6, 48S 0" },
    }),
  }),
  ve: veI(net("h", O), mang("h", O, 2), (c) => mang("h", D, c)),
};
