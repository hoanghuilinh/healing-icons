import { spec, net, mang, den } from "./_dung.mjs";
import { giaBang, veBang } from "./presentation-screen-check.mjs";
const TAM = "M11.537 7.629L8.397 5.797C8.11 5.63 7.75 5.837 7.75 6.168V9.831C7.75 10.163 8.11 10.37 8.397 10.202L11.537 8.37C11.821 8.204 11.821 7.793 11.537 7.627Z";
const LO = "M11.163 8.574l-3.14 1.832c-.107 .062-.225 .094-.343 .094-.117 0-.233-.031-.339-.092-.213-.123-.341-.343-.341-.589v-3.663c0-.246 .127-.467 .341-.589 .213-.123 .468-.123 .682 0l3.14 1.832c.211 .123 .337 .343 .337 .587s-.126 .464-.337 .587Z";
const TAMD = "M7 6.16799C7 5.25683 7.98865 4.69164 8.7742 5.14874L11.8703 6.95513C11.8856 6.9627 11.9006 6.97083 11.9155 6.9795C12.6948 7.43505 12.6948 8.56194 11.9155 9.01749L8.77588 10.8493C7.98818 11.3097 7 10.7411 7 9.83099V6.16799Z";
const DUR = 880, T = 320;
export default {
  y: "Tam giác lùi lại nén người rồi mũi nhọn lao tới, đà của nó làm cả giá bảng chúi về phía trước trên chân phải, chân trái nhấc khỏi sàn, rồi ngả lại đứng yên trên hai chân",
  spec: spec(DUR, {
    ...giaBang(DUR, { lat: `40L 0, 215G -1.3, ${T - 25}L -1.3, ${T + 115}O 6.2, ${T + 150}L 6.2, ${T + 325}S -1.3, ${T + 460}S 0`, ngang: `40L 0, 215G .2, ${T - 25}L .2, ${T + 115}O -.6, ${T + 150}L -.6, ${T + 325}S 0` }),
    tam: {
      o: "7 8", up: "bang", tx: `185G -1.6, 205L -1.6, ${T}F 1.4, ${T + 75}O 2, ${T + 125}L 2, ${T + 310}G -.2, ${T + 440}G 0`,
      sx: `185G .84, 205L .84, ${T}F 1.15, ${T + 75}O .95, ${T + 125}L .95, ${T + 310}G 1`, sy: `185G 1.06, 205L 1.06, ${T}F .92, ${T + 75}O 1.03, ${T + 125}L 1.03, ${T + 310}G 1`,
    },
  }, { tron: true }),
  // Nền outline-duo của hình gốc khoét rỗng trong lòng tam giác.
  ve: veBang({ lo: den("tam", LO), loN: den("tam", TAM) }, (c, s) => (s === "fill-duo" ? mang("tam", TAMD, c) : net("tam", TAM, c))),
};
