import { spec, mang, khoet, den } from "./_dung.mjs";
import { nap, hop, than, ghep } from "./archive-bookmark.mjs";
// Bản Fill gốc đặt đồng hồ lệch 0,75 sang phải và 0,25 xuống dưới: có bộ phận riêng (đuôi f), lúc động về cùng một chỗ với ba bản kia.
const dia = (x, y) => `M${x} ${y - 5.3333}a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667`, kim = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
const ve = (c, f, x, y) => khoet(kim("gio" + f, `M${x} ${y}l2.1588.8867`) + kim("phut" + f, `M${x} ${y}v-2.3333`), mang("dau" + f, dia(x, y), c), "k");
const HO = den("dau", "M17.3333-2a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667");
const dong = (f, x, y, dx, dy) => {
  const v = (s, d) => s.replace(/([OGFL]) (-?[\d.]+)/g, (_, e, n) => `${e} ${+(+n - d).toFixed(3)}`), o = `${x} ${y}`, u = "dau" + f, cuoi = f ? "840G 0" : "840G .16, 997L .16, 999L 0";
  return {
    [u]: { o, s: "120O .9, 330G 1.05, 490L 1.05, 555F 1, 640O .98, 830G 1", tx: v("120O .4, 330G -.4667, 490L -.4667, 555F -.6, 640O -.8, 680G -.8", dx) + ", 840G 0", ty: v("120O -.2667, 330G .5333, 490L .5333, 555F 1.16, 640O 2.8267, 680G 2.8267", dy) + ", " + cuoi },
    ["phut" + f]: { o, up: u, r: "85O -13, 565S 366, 720G 360" },
    ["gio" + f]: { o, up: u, r: "85G -35, 565S 4, 720G 0" },
  };
};
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, vừa điểm giờ thì đồng hồ gõ xuống miệng hộp, khay lún, nắp hé ra rồi đậy lại",
  spec: spec(1000, { ...dong("", 17.3333, 5.3333, 0, 0), ...dong("f", 18.3333, 5.6667, 1, 0.3333), ...hop(555, { lun: 1.6667, nghieng: -8, dai: 85, giu: 40 }) }, { tron: true }),
  ve: ghep(than(nap(9.1675), HO), (c, s) => (s === "fill" ? ve(c, "f", 18.3333, 5.6667) : ve(c, "", 17.3333, 5.3333))),
};
