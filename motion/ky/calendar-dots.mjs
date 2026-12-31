import { spec, den } from "./_dung.mjs";
import { baCham } from "./folder-dots.mjs";
import { khung } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
const TO = "m10,19.3333c0-1.8379,1.4955-3.3333,3.3333-3.3333h8c.2283,0,.4512.0235.6667.0673v-8.734H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h5.6872c-.8168-.6081-1.3539-1.5723-1.3539-2.6667Z";
const C = baCham(17.3333, 18), DUR = 900, T = C.nhip(2).roi + 18, CHAM = C.nhip(2).cham;
// Ba chấm của Fill Duo nằm thấp hơn ba bản kia đúng 1 đơn vị nên là ba bộ phận riêng (d1, d2, d3), cùng động tác, nhún nông hơn vì gần đáy tờ lịch.
const CD = baCham(17.3333, 19.3333), NHAY = { cao: [3.4667, 3.3333, 2], lun: 1.7333 }, thap = (h) => h.replace(/data-part="c/g, 'data-part="d');
const DB = CD.bp(DUR, { cao: [3.7333, 3.6, 2], lun: 1.2667 }), Y = [1, 2, 3].map((k) => doc(DB[`c${k}`].ty, DUR));
// Hai khoảng hở phụ đi giữa hai chấm kề nhau, để mép tờ lịch không nhọn thành gai lúc hai chấm cao thấp khác nhau.
const giua = (k) => khung(DUR, `${15.3333 + 4 * k} 19.3333`, undefined, (t) => ({ ty: (Y[k](t) + Y[k + 1](t)) / 2 })), HO = thap(CD.ho(1.8)) + [0, 1].map((k) => den(`e${k + 1}`, `M${12.5333 + 4 * k} 19.3333a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0-5.6 0`)).join("");
export default {
  y: "Ba chấm nhún thấp xuống rồi nhảy lần lượt như làn sóng, chấm cuối hất góc phải tờ lịch vênh lên quanh khoen trái, rồi tờ lịch buông về chỗ",
  spec: spec(DUR, {
    ...C.bp(DUR, NHAY),
    ...Object.fromEntries(Object.entries(DB).map(([n, b]) => [n.replace("c", "d"), b])), e1: giua(0), e2: giua(1),
    ...nhac(DUR, { goc: `${T}L 0, ${T + 130}O -4.6, ${T + 155}L -4.6, ${CHAM + 60}S 1.4, ${CHAM + 190}G 0`, xuong: `${T}L 0, ${T + 130}O -.3733, ${T + 155}L -.3733, ${CHAM + 60}S .2, ${CHAM + 190}G 0`, ngang: `${T}L 0, ${T + 130}O -.4, ${T + 155}L -.4, ${CHAM + 60}S 0` }),
  }, { tron: true }),
  ve: lich({ canh: 13.7103, day: 10.2189, to: TO, ho: HO }, (c, s) => (s === "fill-duo" ? thap(CD.ve(c)) : C.ve(c))),
};
