import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { giay, veBanDo } from "./map-check.mjs";
// Như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 13.3333, NGHI = "M23 19.6667H16.3333", DONG = `M23 19.6667H${23 - DAI}`;
export const PHAI = 15.6667, DAY = 12.3865;
/** Các bộ phận của dấu trừ. moc: [lúc, đường cong, đầu trái, đầu phải]; them: kênh thêm cho cả nét. */
export const truNgang = (dur, moc, them = {}) => {
  const theo = (f) => moc.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
  const di = { o: "19.6667 19.6667", tx: theo((a, b) => b - 23), d: theo((a, b) => (1 - (b - a) / DAI) / 1.01), ...them };
  return { tru: { ...di, op: `0L 0, 1L 1, ${dur - 2}L 1, ${dur - 1}L 0` }, trun: { o: "19.6667 19.6667", op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` } };
};
const DUR = 880;
export default {
  y: "Dấu trừ co ngắn lại rồi phóng dài sang trái, thúc vào chân tờ bản đồ, cả tờ bị hất văng quanh góc trên bên phải như tấm bảng treo, rồi đu về chỗ",
  spec: spec(DUR, {
    ...giay(DUR, { cham: 318, nghieng: 5, quanh: "20 4", sau: 0.3, tre: 16, phai: PHAI, day: DAY, nhip: [[130, "O", 1], [165, "L", 1], [325, "G", -0.3], [465, "G", 0]], rut: { day: "300L 0, 415O .9, 470L .9, 635G 0" } }),
    // Dấu sát mép phải: lúc động giữ lùi vào 0,16.
    ...truNgang(DUR, [[0, "L", 16.3333, 23], [2, "L", 16.3333, 22.84], [165, "O", 19.4, 21], [210, "L", 19.4, 21], [335, "F", 14.4, 22.7], [425, "O", 13.3, 22.8], [470, "L", 13.3, 22.8], [635, "G", 16.8, 22.7], [780, "G", 16.3333, 22.84], [877, "L", 16.3333, 22.84], [879, "L", 16.3333, 23]]),
  }, { tron: true }),
  ve: veBanDo({
    phai: PHAI, day: DAY, nep: 16.7, ho: netDen("tru", DONG, 4.8, AN), hoT: netDen("tru", DONG, 5.6, AN),
    khuyet: "M8.6987 17.8C9.1373 17.9625 13.3144 19.6224 13.3575 19.2843C13.5453 17.8079 14.806 16.6667 16.3333 16.6667H30V30H8.6987Z",
    khuyetT: "M13.4987 20.6094C13.3987 20.3107 13.3333 19.9973 13.3333 19.6667C13.3333 18.012 14.6787 16.6667 16.3333 16.6667H30V30H13.4987Z",
    khuyetD: "M13.4827 20.604C13.3857 20.3091 13.3333 19.994 13.3333 19.6667C13.3333 18.2068 14.376 16.9905 15.7573 16.7219C15.9437 16.6856 16.1363 16.6667 16.3333 16.6667H30V30H13.4827Z",
  }, (c) => net("trun", NGHI, c) + net("tru", DONG, c, AN)),
};
