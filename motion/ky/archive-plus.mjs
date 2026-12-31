import { spec, net } from "./_dung.mjs";
import { nap, hop, than, ghep } from "./archive-bookmark.mjs";
const CONG = "M18.3333 2.3333V9M21.6667 5.6667H15";
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" d="${CONG}"/>`;
export default {
  y: "Dấu cộng vặn ngược lùi ra góc, xoay bật một phần tư vòng ấn xuống miệng hộp, khay lún, nắp bị hích hé ra rồi khép lại",
  spec: spec(880, {
    cong: { o: "18.3333 5.6667", deu: 90, r: "160O -26, 195G -26, 435S 97, 600G 88.5, 760G 90", s: "165O .86, 210G .86, 440G 1.14, 485G 1.14, 645G .97, 790G 1", tx: "165O .6667, 210G .6667, 350F -.4667, 440O -.8, 485G -.8, 645G .1333, 790G 0", ty: "165O -.6667, 210G -.6667, 350F 1, 440O 2.8, 485G 2.8, 645G -.2, 790G 0" },
    ...hop(350),
  }, { tron: true }),
  ve: ghep(than(nap(11.5405), HO), (c) => net("cong", CONG, c)),
};
