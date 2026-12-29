import { spec, mang, khoet, den } from "./_dung.mjs";
import { nap, hop, than, ghep } from "./archive-bookmark.mjs";
// Bản Fill gốc đặt đồng hồ lệch 0,75 sang phải và 0,25 xuống dưới: có bộ phận riêng (đuôi f), lúc động về cùng một chỗ với ba bản kia.
const dia = (x, y) => `M${x} ${y - 4}a4 4 0 1 0 0 8a4 4 0 1 0 0-8`, kim = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
const ve = (c, f, x, y) => khoet(kim("gio" + f, `M${x} ${y}l1.6191.665`) + kim("phut" + f, `M${x} ${y}v-1.75`), mang("dau" + f, dia(x, y), c), "k");
const HO = den("dau", "M13-1.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11");
const dong = (f, x, y, dx, dy) => {
  const v = (s, d) => s.replace(/([OGFL]) (-?[\d.]+)/g, (_, e, n) => `${e} ${+(+n - d).toFixed(3)}`), o = `${x} ${y}`, u = "dau" + f, cuoi = f ? "840G 0" : "840G .12, 997L .12, 999L 0";
  return {
    [u]: { o, s: "120O .9, 330G 1.05, 490L 1.05, 555F 1, 640O .98, 830G 1", tx: v("120O .3, 330G -.35, 490L -.35, 555F -.45, 640O -.6, 680G -.6", dx) + ", 840G 0", ty: v("120O -.2, 330G .4, 490L .4, 555F .87, 640O 2.12, 680G 2.12", dy) + ", " + cuoi },
    ["phut" + f]: { o, up: u, r: "85O -13, 565S 366, 720G 360" },
    ["gio" + f]: { o, up: u, r: "85G -35, 565S 4, 720G 0" },
  };
};
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, vừa điểm giờ thì đồng hồ gõ xuống miệng hộp, khay lún, nắp hé ra rồi đậy lại",
  spec: spec(1000, { ...dong("", 13, 4, 0, 0), ...dong("f", 13.75, 4.25, 0.75, 0.25), ...hop(555, { lun: 1.25, nghieng: -8, dai: 85, giu: 40 }) }, { tron: true }),
  ve: ghep(than(nap(6.8756), HO), (c, s) => (s === "fill" ? ve(c, "f", 13.75, 4.25) : ve(c, "", 13, 4))),
};
