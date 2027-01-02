import { spec, net, mang } from "./_dung.mjs";
import { nhipVong, veVong } from "./circle-arrow-down.mjs";
import { k60 } from "./repeat-2.mjs";
const MOC = "M9.2333 8.8253c.5173-1.4093 1.7253-1.9893 2.9067-1.9893 1.1933 0 2.424.8507 2.424 2.4107 0 2.3787-2.4213 1.9573-2.7947 4.0867", CHAM = "M11.7213 18.0893c-.736 0-1.3333-.5987-1.3333-1.3333s.5973-1.3333 1.3333-1.3333 1.3333.5987 1.3333 1.3333-.5973 1.3333-1.3333 1.3333Z";
/** Cái đầu nghiêng: moc là móc câu xoay quanh cổ, cham là dấu chấm, bay: cả dấu hỏi đi theo vòng (kênh ty, tx), vong như nhipVong ở circle-arrow-down.mjs. Mốc theo số khung 60 Hz. */
export const nghieng = (dur, { h = 0, moc, cham, bay = {}, vong }) => {
  const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k60(m)]));
  return spec(dur, { ...nhipVong(dur, { h, ...K(vong) }), bay: { o: "12 12", ...K(bay) }, moc: { o: "11.77 12.6", up: "bay", ...K(moc) }, cham: { o: "11.7213 16.756", up: "bay", ...K(cham) } }, { tron: true });
};
// Dấu hỏi là hai bộ phận cứng, lúc nghỉ dùng luôn hình động nên không cần hình nghỉ riêng.
const V = veVong({ net: "", dong: (c) => net("moc", MOC, c) + mang("cham", CHAM, c), to: "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Zm-.2787 16.756c-.736 0-1.3333-.5987-1.3333-1.3333s.5973-1.3333 1.3333-1.3333 1.3333.5987 1.3333 1.3333-.5973 1.3333-1.3333 1.3333Zm2.0387-5.8027c-.6093.4253-.9067.6547-1.0067 1.22-.084.4853-.5067.8267-.9827.8267-.0573 0-.116-.004-.1747-.0147-.544-.096-.908-.6133-.8107-1.1587.248-1.4093 1.1627-2.048 1.832-2.5147.7027-.4907.9467-.696.9467-1.3987 0-1.116-.9307-1.4107-1.4227-1.4107-.552 0-1.5427.1733-1.9693 1.3333-.1907.5187-.7613.784-1.284.5947-.5187-.1907-.784-.7653-.5933-1.2827.608-1.656 2.0453-2.6453 3.8467-2.6453 1.6587 0 3.4227 1.1947 3.4227 3.4107 0 1.7827-1.0413 2.5093-1.804 3.04Z" });
export const VE = Object.fromEntries(Object.entries(V).map(([k, s]) => [k, s.replace(/<path [^>]*d="" \/>/g, "")]));
export default {
  y: "Chú chó nghiêng đầu: móc câu ngả sang trái nghe ngóng, khựng lại, rồi ngả thật sâu sang phải như hỏi hả, dấu chấm lăn theo giữ dưới cổ, vòng chao theo cái đầu, gật thêm một chút rồi ngẩng về",
  spec: nghieng(1000, {
    moc: { r: "9S -17, 13L -17, 26S 33, 32S 30, 38S 37, 41L 37, 51S -5, 58S 0", tx: "9S -1, 13L -1, 26S 1.5, 41L 1.5, 51S -.2, 58S 0", ty: "13L 0, 26S .5, 41L .5, 51S 0" },
    cham: { tx: "2L 0, 11S -.6, 15L -.6, 28S .8, 42L .8, 53S -.2, 59S 0", ty: "13L 0, 26S .35, 42L .35, 53S 0" },
    vong: { dat: "10S -.7, 14L -.7, 27S 1, 41L 1, 52S -.2, 59S 0", doc: "14L 0, 20S -.03, 27S .02, 41L .02, 52S 0", ngang: "14L 0, 20S .03, 27S -.03, 41L -.03, 52S 0" },
  }),
  ve: VE,
};
