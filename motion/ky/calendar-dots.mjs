import { spec, den } from "./_dung.mjs";
import { baCham } from "./folder-dots.mjs";
import { khung } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
const TO = "m7.5,14.5c0-1.3784,1.1216-2.5,2.5-2.5h6c.1712,0,.3384.0176.5.0505v-6.5505H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h4.2654c-.6126-.4561-1.0154-1.1792-1.0154-2Z";
const C = baCham(13, 13.5), DUR = 900, T = C.nhip(2).roi + 18, CHAM = C.nhip(2).cham;
// Ba chấm của Fill Duo nằm thấp hơn ba bản kia đúng 1 đơn vị nên là ba bộ phận riêng (d1, d2, d3), cùng động tác, nhún nông hơn vì gần đáy tờ lịch.
const CD = baCham(13, 14.5), NHAY = { cao: [2.6, 2.5, 1.5], lun: 1.3 }, thap = (h) => h.replace(/data-part="c/g, 'data-part="d');
const DB = CD.bp(DUR, { cao: [2.8, 2.7, 1.5], lun: 0.95 }), Y = [1, 2, 3].map((k) => doc(DB[`c${k}`].ty, DUR));
// Hai khoảng hở phụ đi giữa hai chấm kề nhau, để mép tờ lịch không nhọn thành gai lúc hai chấm cao thấp khác nhau.
const giua = (k) => khung(DUR, `${11.5 + 3 * k} 14.5`, undefined, (t) => ({ ty: (Y[k](t) + Y[k + 1](t)) / 2 })), HO = thap(CD.ho(1.35)) + [0, 1].map((k) => den(`e${k + 1}`, `M${9.4 + 3 * k} 14.5a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0-4.2 0`)).join("");
export default {
  y: "Ba chấm nhún thấp xuống rồi nhảy lần lượt như làn sóng, chấm cuối hất góc phải tờ lịch vênh lên quanh khoen trái, rồi tờ lịch buông về chỗ",
  spec: spec(DUR, {
    ...C.bp(DUR, NHAY),
    ...Object.fromEntries(Object.entries(DB).map(([n, b]) => [n.replace("c", "d"), b])), e1: giua(0), e2: giua(1),
    ...nhac(DUR, { goc: `${T}L 0, ${T + 130}O -4.6, ${T + 155}L -4.6, ${CHAM + 60}S 1.4, ${CHAM + 190}G 0`, xuong: `${T}L 0, ${T + 130}O -.28, ${T + 155}L -.28, ${CHAM + 60}S .15, ${CHAM + 190}G 0`, ngang: `${T}L 0, ${T + 130}O -.3, ${T + 155}L -.3, ${CHAM + 60}S 0` }),
  }, { tron: true }),
  ve: lich({ canh: 10.2827, day: 7.6642, to: TO, ho: HO }, (c, s) => (s === "fill-duo" ? thap(CD.ve(c)) : C.ve(c))),
};
