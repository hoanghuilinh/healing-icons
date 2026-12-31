import { spec, net, mang, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { cungHo } from "./circle-compose.mjs";
import { DU, mauDuong, netNe, theo, yenDong } from "./chats.mjs";
export const VONG = "M12.9461 2.3977C12.6331 2.3672 12.3207 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6615 2.3333 12S6.6613 21.6667 12 21.6667S21.6667 17.3385 21.6667 12C21.6667 11.6793 21.6327 11.3668 21.6024 11.054";
export const BUT = "M10.3333 13.6667C10.3333 13.6667 13.4451 13.5549 14.5453 12.4547L21.0453 5.9547C21.8737 5.1263 21.8737 3.7831 21.0453 2.9547C20.2169 2.1263 18.8737 2.1263 18.0453 2.9547L11.5453 9.4547C10.5079 10.4921 10.3333 13.6667 10.3333 13.6667Z";
const VONGF = "M1.3333 12C1.3333 6.1092 6.109 1.3333 12 1.3333C12.3804 1.3333 12.7485 1.3737 13.0432 1.4025C13.5928 1.4561 13.9951 1.9451 13.9413 2.4948C13.8877 3.0445 13.3987 3.4466 12.8491 3.393C12.5176 3.3607 12.2609 3.3333 12 3.3333C7.2136 3.3333 3.3333 7.2137 3.3333 12S7.2136 20.6667 12 20.6667S20.6667 16.7863 20.6667 12C20.6667 11.7389 20.6392 11.4827 20.6071 11.1503C20.5539 10.6006 20.9564 10.1118 21.5061 10.0587C22.0559 10.0055 22.5445 10.408 22.5977 10.9577C22.6261 11.2509 22.6667 11.6197 22.6667 12C22.6667 17.8908 17.8909 22.6667 12 22.6667S1.3333 17.8908 1.3333 12Z";
const BUTF = "M21.7495 2.2505C20.7855 1.2865 19.1041 1.2865 18.1401 2.2505L10.615 9.7756C9.7537 10.637 9.4457 12.5196 9.3403 13.5636C9.311 13.8623 9.4163 14.1596 9.6283 14.3716C9.8177 14.5609 10.071 14.6649 10.335 14.6649C10.3683 14.6649 10.403 14.6636 10.435 14.6596C11.4803 14.5529 13.3616 14.2476 14.2243 13.3849L21.7508 5.8585C22.7428 4.8638 22.7415 3.2465 21.7495 2.2505Z";
const BUTD = "M17.7409 2.1782C18.8675 1.0517 20.6953 1.0517 21.8219 2.1782C22.9484 3.3047 22.9484 5.1326 21.8219 6.2591L13.4885 14.5924C13.1021 14.9788 12.5917 15.2293 12.1379 15.3989C11.6681 15.5745 11.1665 15.6968 10.7221 15.7825C10.2742 15.8689 9.862 15.9224 9.5629 15.9544C9.4126 15.9705 9.2892 15.9813 9.2019 15.9881C8.8662 16.0147 8.5414 15.9556 8.2929 15.7071C8.0438 15.458 7.9854 15.1341 8.0119 14.7981C8.0187 14.7108 8.0296 14.5873 8.0456 14.4372C8.0776 14.138 8.1311 13.7259 8.2175 13.2779C8.3032 12.8335 8.4255 12.3319 8.6011 11.8621C8.7707 11.4084 9.0212 10.8979 9.4076 10.5116L17.7409 2.1782Z";
const DIA = "M12 1.3333C6.1091 1.3333 1.3333 6.1089 1.3333 12S6.1091 22.6667 12 22.6667S22.6667 17.8911 22.6667 12S17.8909 1.3333 12 1.3333Z";
// Hai cánh cửa của vòng hở, cùng đi từ góc dưới trái: cánh trên tới đầu nét trên, cánh dưới tới đầu nét phải; mỗi cánh vẽ dư tới giữa miệng.
const TREN = cungHo(225, 40), DUOI = cungHo(225, 410);
/** Vòng hở né bút: hai đầu nét rút trước khi bút tới, khép theo khi bút rời đi. vong: chuyển động của vòng, but: của bút; hep: mỗi đầu nét khép thêm tối đa mấy đơn vị. */
export const vongNe = (dur, vong, but, { khe = 1.1, hep = 4.2 } = {}) => {
  const V = theo(dur, vong), M = theo(dur, but), H = mauDuong(BUT, 0.5), op = yenDong(dur);
  const canh = (d, dau) => { const { kenh } = netNe(dur, { d, dau, M: V, vat: (t) => H.map(M(t)), khe, xa: () => hep, v: 2.2 }); return { ...khung(dur, vong.o, "vong", (t) => ({ d: kenh(t) })), op: op.dong }; };
  return { but, vong, yen: { o: vong.o, up: "vong", op: op.yen }, tren: canh(TREN, [12.9461, 2.3977]), duoi: canh(DUOI, [21.6024, 11.054]) };
};
const veVong = (yen = net("yen", VONG)) => yen + net("tren", TREN + DU, 1, AN) + net("duoi", DUOI + DU, 1, AN);
/** Bút xoay trong tay: ngả ngược lui độ tới lúc T0, rồi quay thuận kim đồng hồ trọn vòng và lố qua độ tới lúc T1; tốc độ gần đều nên không khựng. */
export const xoayBut = ({ T0, T1, lui, qua, vong = 360 }) => Array.from({ length: 25 }, (_, i) => { const u = i / 24, e = 0.35 * u + 0.65 * u * u * (3 - 2 * u); return `${+(T0 + (T1 - T0) * u).toFixed(1)}${i ? "L" : "O"} ${+(-lui + (vong + qua + lui) * e).toFixed(2)}`; }).join(", ");
/** Bút Fill Duo dài hơn và nằm lệch nên có trục riêng (butd): cùng nhịp, cùng đích với bút kia. d: đích gần hơn mấy đơn vị theo mỗi trục. */
const DUR = 920, but = (o, d) => ({ o, tx: `110O .3, 265S ${-3.7 + d}, 425L ${-3.7 + d}, 585S -.4, 640O -.9, 770G .2, 885G 0`, ty: `110O -.3, 265S ${3.7 - d}, 425L ${3.7 - d}, 585S .4, 640O .9, 770G -.2, 885G 0`, r: `${xoayBut({ T0: 110, T1: 600, lui: 9, qua: 5 })}, 770G 359, 885G 360`, s: "110G 1, 250S .88, 445L .88, 585S 1" });
export default {
  y: "Bút rời miệng vòng, chúi vào giữa xoay trọn một vòng quanh ngón tay, miệng vòng chúm lại rồi bật mở, bút phóng trở ra chấm ngòi xuống đúng chỗ cũ làm vòng lún một nhịp",
  spec: spec(DUR, {
    ...vongNe(DUR, { o: "12 12", tx: "575L 0, 640O -.9, 770G .25, 885G 0", ty: "575L 0, 640O .9, 770G -.25, 885G 0" }, but("15.7 8.3", 0), { khe: 0.9, hep: 4.2 }),
    butd: but("15.3333 8.6667", 0.3667),
  }, { tron: true }),
  ve: {
    outline: veVong() + net("but", BUT, 2),
    "outline-duo": mang("but", BUT, 2, 'opacity=".3"') + veVong() + net("but", BUT),
    fill: veVong(mang("yen", VONGF)) + mang("but", BUTF, 2),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + mang("butd", BUTD),
  },
};
