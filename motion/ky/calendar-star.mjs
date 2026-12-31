import { spec, den } from "./_dung.mjs";
import { lich, treo } from "./calendar-alert.mjs";
import { veSao, hoSao, nhaySao } from "./file-star.mjs";
const TO = "m13.0312,21.1588l.2455-1.4277-1.0371-1.0104c-.8243-.8028-1.1159-1.9817-.7591-3.0768.3561-1.0931 1.2839-1.8749,2.4212-2.0404l1.4336-.2083.6407-1.2981c.4961-1.0045,1.5273-1.6276,2.6908-1.6276s2.1947.6231,2.6901,1.6256l.6413 1.3001.002.0003v-6.0621H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h7.3384c-.0301-.2753-.0223-.558.0263-.8412Z";
const DUR = 900, T = 540, Y = 13.424;
// Đĩa trơn đi theo sao lúc đang xoay, che các khía giữa năm cánh để mép tờ lịch không gồ ghề; lúc nghỉ nằm lọt trong chỗ khuyết.
const DIA = den("dia", "M18.6667 14.6467a3.3333 3.3333 0 1 0 0 6.6667a3.3333 3.3333 0 1 0 0-6.6667");
export default {
  y: "Sao nhún xuống rồi nhảy lên xoay đúng một cánh, tờ lịch mất chỗ tựa nên đu vào khoảng trống sao vừa bỏ lại, sao đáp xuống thì hích tờ lịch văng ngược ra rồi đu về",
  spec: spec(DUR, {
    ...nhaySao(DUR, 18.6667, Y, T, { cao: 1.7333, ngang: -0.4 }),
    dia: { o: "18.6667 17.98", up: "nhay", s: `170L 1, 245S 2.2, ${T - 110}L 2.2, ${T + 60}G 1` },
    ...treo(DUR, { goc: `195L 0, 390S -3.2, ${T}L -3.2, ${T + 105}O 3, ${T + 125}L 3, 790S -.5, 870S 0`, ngang: `195L 0, 390S -.2, ${T}L -.2, ${T + 105}O -.6, ${T + 125}L -.6, 790S 0`, xuong: `${T}L 0, ${T + 105}O -.1333, 790S 0` }),
  }, { tron: true }),
  ve: lich({ day: 12.048, to: TO, ho: hoSao(18.6667, Y) + DIA }, (c, s) => veSao(18.6667, Y, c, s)),
};
