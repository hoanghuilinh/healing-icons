import { spec } from "./_dung.mjs";
import { tuyen, vach } from "./arrows-opposite-direction-x.mjs";
import { nhipVong, veVong } from "./circle-arrow-down.mjs";
import { k60 } from "./repeat-2.mjs";
const B = vach("b", [16.3333, 12], [7.6667, 12], 7.5);
/** Bánh kẹp: dai là mỗi đầu vạch trừ dài thêm bao nhiêu, vong như nhipVong (h 90: doc là chiều cao, ngang là bề rộng), tay: kênh ty, r của nhân bánh (vạch trừ). Mốc theo số khung 60 Hz. */
export const kep = (dur, { dai, vong, tay = {} }) => {
  const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k60(m)])), d = k60(dai);
  return spec(dur, { ...nhipVong(dur, { h: 90, ...K(vong) }), tay: { o: "12 12", ...K(tay) }, ...B.di(dur, { mui: d, duoi: tuyen(d, -1), up: "tay" }) }, { tron: true });
};
export const VE = veVong({ net: "M7.6667 12H16.3333", dong: B.net, to: "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Zm4.3333 11.6667H7.6667c-.552 0-1-.448-1-1s.448-1 1-1h8.6667c.552 0 1 .448 1 1s-.448 1-1 1Z", toDuo: "M16.3335 13H7.6668C7.1147 13 6.6668 12.5521 6.6668 12 6.6668 11.4479 7.1147 11 7.6668 11H16.3335C16.8856 11 17.3335 11.4479 17.3335 12 17.3335 12.5521 16.8856 13 16.3335 13Z" });
export default {
  y: "Bánh kẹp: vòng phồng lên hít hơi, rồi bị ấn bẹp từ trên xuống dưới lên, nhân ở giữa là vạch trừ bị ép phòi dài ra gần chạm hai bên, ghì thêm một chút, buông tay thì bánh bật cao quá cỡ, nhân rụt ngắn lại",
  spec: kep(900, {
    dai: "7S -1, 9L -1, 17S 2.9, 20L 2.9, 23S 3.2, 26L 3.2, 32S -1, 41S .4, 51S 0",
    vong: {
      doc: "7S .06, 9L .06, 17S -.19, 20L -.19, 23S -.215, 26L -.215, 32S .08, 41S -.03, 51S 0",
      ngang: "7S -.04, 9L -.04, 17S .1, 20L .1, 23S .115, 26L .115, 32S -.05, 41S .02, 51S 0",
    },
  }),
  ve: VE,
};
