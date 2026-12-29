import { spec, net } from "./_dung.mjs";
import { nap, hop, than, ghep } from "./archive-bookmark.mjs";
const CONG = "M13.75 1.75V6.75M16.25 4.25H11.25";
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round" d="${CONG}"/>`;
export default {
  y: "Dấu cộng vặn ngược lùi ra góc, xoay bật một phần tư vòng ấn xuống miệng hộp, khay lún, nắp bị hích hé ra rồi khép lại",
  spec: spec(880, {
    cong: { o: "13.75 4.25", deu: 90, r: "160O -26, 195G -26, 435S 97, 600G 88.5, 760G 90", s: "165O .86, 210G .86, 440G 1.14, 485G 1.14, 645G .97, 790G 1", tx: "165O .5, 210G .5, 350F -.35, 440O -.6, 485G -.6, 645G .1, 790G 0", ty: "165O -.5, 210G -.5, 350F .75, 440O 2.1, 485G 2.1, 645G -.15, 790G 0" },
    ...hop(350),
  }, { tron: true }),
  ve: ghep(than(nap(8.6554), HO), (c) => net("cong", CONG, c)),
};
