import { spec, mo } from "./_dung.mjs";
import { hamMoc, vach, veVach } from "./caret-down.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
// Chevron có vạch chặn. Hướng khác thì đổi HINH, VACH, H (caret-down: 90 là võng sang trái) và path `to`; nhịp giữ nguyên dấu vì `tien` tính theo hướng chỉ.
//   veCoVach(HINH, to, VACH, H): bốn style, vạch là lớp màu 2 (mờ 0,4 ở Fill Duo).
//   Mép đỉnh cách mép vạch 3,667 lúc nghỉ: chạm là tien 2.7 (khe 0,9), vạch nhận lực sau 48 ms, từ đó tien = 2.7 + độ võng.
export const HINH = { d: [10.6667, 12], h: 180, L: 11.785, n: 5 }, VACH = [[5, 3.6667], [5, 20.3333]];
export const veCoVach = (hinh, to, V, H) => { const k = veGoc([{ ten: "g", hinh, to }]), n = (c) => veVach("v", V, c, { H }); return { outline: k.outline + n(2), "outline-duo": k["outline-duo"] + n(1), fill: k.fill + n(2), "fill-duo": k["fill-duo"] + mo(0.4, n(2)) }; };
const DUR = 880;
export default {
  y: "Dấu trượt tới, đỉnh khựng trước vạch còn hai cánh theo đà úp oằn tới như bàn tay vỗ vào, vạch võng ra sau rồi bật lại đẩy trả dấu về",
  spec: spec(DUR, {
    ...nhipGoc("g", HINH, {
      tien: "175S -2.3, 315F 2.7, 363L 2.7, 460O 5.1, 485L 5.1, 665S -1.3, 840G 0",
      m: "175S -5, 310S -15, 455S -4, 495L -4, 680S -7, 850G 0",
      c: "175S 4, 310S -8, 468S 12, 500L 12, 635S -9, 790G 0",
    }, DUR),
    ...vach(DUR, "v", VACH, 90, hamMoc("363L 0, 460O 2.4, 485L 2.4, 650S -.9, 820S 0", DUR)),
  }, { tron: true }),
  ve: veCoVach(HINH, "m19 21.3333c-.2559 0-.5117-.0976-.7071-.2929l-8.3333-8.3333c-.3907-.3907-.3907-1.0235 0-1.414l8.3333-8.3333c.3907-.3907 1.0235-.3907 1.414 0s.3907 1.0235 0 1.414l-7.6263 7.6263 7.6263 7.6263c.3907.3907.3907 1.0235 0 1.414-.1953.1953-.4512.2929-.7071.2929Z", VACH, 90),
};
