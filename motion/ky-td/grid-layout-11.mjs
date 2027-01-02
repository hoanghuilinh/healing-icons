import { doc } from "./_td.mjs";
import { cuonTrang } from "../ky/grid-layout-11.mjs";
// Kéo xuống: băng giãn đúng bằng quãng nội dung bị kéo nên khe giữa hai bên giữ nguyên, mép dưới cửa sổ cũng hạ theo.
const keo = "4L 0, 15O 5.8, 20L 5.8", cuon = (k) => `4L 0, ${15 + k}O 5.8, ${20 + k}L 5.8, ${41 + k}S -12.9, ${43 + k}L -12.9, ${51 + k}S -11.6, 58S -12`;
// Lúc buông, đáy băng bám sát đầu trang cho tới khi co quá cỡ thường một chút.
const C = doc("tx", cuon(0), 60), bam = Array.from({ length: 10 }, (_, i) => `${21 + i}L ${Math.max(-1.3, C(21 + i)).toFixed(3)}`).join(", ");
// Băng nẩy khỏi nóc, mép trên cửa sổ đi theo để khe dưới băng không rộng ra.
const NAY = "4S -.5, 15O 0, 20L 0, 28L 0, 33O -2.2, 36L -2.2, 48S .2, 56S 0";
export default {
  y: "Kéo để làm mới: cả trang bị kéo tuột xuống quá đáy, băng đầu trang giãn dài theo như kẹo cao su, giữ một nhịp rồi buông, trang bắn vọt lên cuộn sang trang mới, băng co phắt lại nẩy lên khỏi nóc",
  ...cuonTrang(1000, { o: cuon(0), d: [0.3, 0.6, 0.9].map(cuon), day: `${keo}, ${bam}, 38L -1.3, 50S .2, 57S 0`, mep: `${keo}, 31S 0`, cua: "4S -.5, 15O 0, 20L 0, 28L 0, 33O -3, 36L -3, 48S 0", bang: { ty: NAY } }),
};
