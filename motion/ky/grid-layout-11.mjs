import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { oBo } from "./grid-empty-obj-bottom-left.mjs";
import { vanh, tam, nen } from "./grid-layout-2.mjs";
import { doi } from "./grid-layout-4.mjs";
// Trang dài lặp lại sau 12 đơn vị (ô cao 10 cách 2, ba dòng cách nhau 4) nên cuộn đúng một trang là về đúng hình cũ.
// Nội dung nhìn qua cửa sổ: mép trên đứng ngay dưới băng, mép dưới "mep" hạ theo khi trang bị kéo xuống.
const BANG = { n: "bang", khoi: [2.6667, 2.6667, 21.3333, 20], xen: [["day", 9.3333, 1, false]] }, DONG = [12.3333, 16.3333, 20.3333], LAP = [0, 12, 24];
const o = (kieu) => (kieu === "to" ? LAP.map((d) => oBo([2.6667, 11.3333 + d, 11.3333, 21.3333 + d], 2.3333)) : LAP.map((d) => oBo([3.6667, 12.3333 + d, 10.3333, 20.3333 + d], 1.3333))).join("");
const dong = (c) => DONG.map((y, i) => net("d" + i, LAP.map((d) => `M14.3333 ${+(y + d).toFixed(4)}H20.3333`).join(""), c)).join("");
const CUA = den("cua", "M-12-12H36V10.3333H-12Z") + den("mep", "M-12 22.05H36V60H-12Z"), nhin = (id, h) => khoet(CUA, h, id);
const VE = {
  outline: nhin("n", net("o", o()) + dong(2)) + vanh(BANG), "outline-duo": mo(0.3, nen(BANG)) + nhin("n", net("o", o()) + dong(1)) + vanh(BANG),
  fill: nhin("n", mang("o", o("to")) + dong(2)) + tam(BANG), "fill-duo": mo(0.4, nhin("m", dong(2))) + nhin("n", mang("o", o("to"))) + tam(BANG),
};
/** Dãy mốc muộn hơn k khung hình. */
const tre = (m, k) => m.replace(/([\d.]+)(?=[OGFPSL] )/g, (n) => +(+n + k).toFixed(2));
/** o: ô trái cuộn bao nhiêu (kết thúc ở -12), d: dãy mốc ba dòng; day: đáy băng chạy; mep, cua: mép dưới, mép trên cửa sổ dời; bang: kênh riêng của băng. Mốc đếm bằng khung 60 Hz. */
export const cuonTrang = (dur, { o: O, d, day, mep = "1L 0", cua = "1L 0", bang = {} }) => ({
  spec: spec(dur, {
    bang: { o: "12 6", ...Object.fromEntries(Object.entries(bang).map(([k, m]) => [k, k === "o" ? m : k60(m)])) }, day: { o: "12 9.3333", up: "bang", ty: k60(day) }, cua: { o: "12 12", ty: k60(cua) }, mep: { o: "12 12", ty: k60(mep) },
    o: { o: "7 16.3333", ty: k60(O) }, ...Object.fromEntries(d.map((m, i) => ["d" + i, { o: "17.3333 16.3333", ty: k60(m) }])),
  }, { tron: true }), ve: VE,
});
const cuon = (k) => `6S .9, ${8 + k}L .9, ${21 + k}G -12.5, ${24 + 3 * k}L -12.5, ${35 + 4 * k}S -11.5, 50S -12`;
export default {
  y: "Cuộn trang: nội dung nhích xuống lấy đà rồi vuốt trôi lên chui dưới băng đầu trang, ba dòng chạy theo so le sau ô, băng bị ép mỏng nhẹ, trang mới dừng quá đà một chút rồi nhún về",
  ...cuonTrang(900, { o: cuon(0), d: [0.15, 0.3, 0.45].map(cuon), day: "6S .5, 8L .5, 17G -1.5, 25L -1.5, 37S .3, 47S 0", cua: "8L 0, 17G -.8, 25L -.8, 37S 0" }),
};
