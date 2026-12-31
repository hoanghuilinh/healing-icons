import { spec } from "./_td.mjs";
import goc, { kep, truot } from "../ky/brackets-square-dots.mjs";
const DUR = 940, K = 300;
const bi = { tx: [[K - 20, "L", 0], [K, "L", 0.95], [K + 85, "L", 0.95], [K + 215, "O", -2], [K + 245, "L", -2], [K + 410, "G", 0.2], [K + 520, "G", 0]], sx: `${K - 20}L 1, ${K + 5}O .82, ${K + 85}L .88, ${K + 180}O 1.18, ${K + 330}G 1`, sy: `${K - 20}L 1, ${K + 5}O 1.18, ${K + 85}L 1.12, ${K + 180}O .86, ${K + 330}G 1` };
export default {
  y: "Hai ngoặc vuông cứng như hàm ê tô lùi hẳn ra ngoài lấy đà rồi kẹp sập vào, dồn hai chấm ngoài sát lại, chấm giữa bị kẹp bắn vọt lên, hai ngoặc bật văng rộng ra hai phía kéo hai chấm dạt theo, chấm giữa rơi xuống đúng khe giữa rồi tất cả khép về",
  spec: spec(DUR, {
    ...kep([[165, "S", -3], [195, "L", -3], [K, "F", 2.4], [K + 25, "O", 2.1], [K + 50, "L", 2.4], [K + 85, "L", 2.4], [K + 220, "O", -5.6], [K + 250, "L", -5.6], [K + 420, "G", 0.5], [K + 540, "G", 0]]),
    c1: truot(0, bi), c3: truot(2, bi),
    c2: { o: "12 17.3333", ty: `${K - 5}L 0, ${K + 175}O -9.8, ${K + 355}F 0`, sy: `${K - 5}L 1, ${K + 40}O 1.3, ${K + 175}G 1, ${K + 355}F 1.16, ${K + 405}O .78, ${K + 520}G 1.04, ${K + 600}G 1`, sx: `${K - 5}L 1, ${K + 40}O .84, ${K + 175}G 1, ${K + 355}F .92, ${K + 405}O 1.16, ${K + 520}G .98, ${K + 600}G 1` },
  }, { tron: true }),
  ve: goc.ve,
};
