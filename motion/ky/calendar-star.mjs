import { spec, den } from "./_dung.mjs";
import { lich, treo } from "./calendar-alert.mjs";
import { veSao, hoSao, nhaySao } from "./file-star.mjs";
const TO = "m9.7734,15.8691l.1841-1.0708-.7778-.7578c-.6182-.6021-.8369-1.4863-.5693-2.3076.2671-.8198.9629-1.4062,1.8159-1.5303l1.0752-.1562.4805-.9736c.3721-.7534,1.1455-1.2207,2.0181-1.2207s1.646.4673,2.0176,1.2192l.481.9751.0015.0002v-4.5466H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h5.5038c-.0226-.2065-.0167-.4185.0197-.6309Z";
const DUR = 900, T = 540, Y = 10.068;
// Đĩa trơn đi theo sao lúc đang xoay, che các khía giữa năm cánh để mép tờ lịch không gồ ghề; lúc nghỉ nằm lọt trong chỗ khuyết.
const DIA = den("dia", "M14 10.985a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5");
export default {
  y: "Sao nhún xuống rồi nhảy lên xoay đúng một cánh, tờ lịch mất chỗ tựa nên đu vào khoảng trống sao vừa bỏ lại, sao đáp xuống thì hích tờ lịch văng ngược ra rồi đu về",
  spec: spec(DUR, {
    ...nhaySao(DUR, 14, Y, T, { cao: 1.6, ngang: -0.3 }),
    dia: { o: "14 13.485", up: "nhay", s: `190L 1, 265O 2.02, ${T - 110}L 2.02, ${T + 60}G 1` },
    ...treo(DUR, { goc: `195L 0, 390S -3.2, ${T}L -3.2, ${T + 105}O 3, ${T + 125}L 3, 790S -.5, 870S 0`, ngang: `195L 0, 390S -.15, ${T}L -.15, ${T + 105}O -.45, ${T + 125}L -.45, 790S 0`, xuong: `${T}L 0, ${T + 105}O -.1, 790S 0` }),
  }, { tron: true }),
  ve: lich({ day: 9.036, to: TO, ho: hoSao(14, Y) + DIA }, (c, s) => veSao(14, Y, c, s)),
};
