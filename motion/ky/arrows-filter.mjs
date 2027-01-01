import { spec } from "./_dung.mjs";
import { haiMuiTen, veHai } from "./arrows-expand-x.mjs";
const COC = { dai: 15.3333, toi: 20, canh: 5.6569, khuc: 0, tam: 7.6667 };
/** Mũi trái chỉ xuống, mũi phải chỉ lên (màu phụ). */
export const XUONG = { p: "a", H: { ...COC, mui: [7, 19.6667], huong: [0, 1] } }, LEN = { p: "b", H: { ...COC, mui: [17, 4.3333], huong: [0, -1] } };
// Thân đứng mà nghiêng nhẹ thì Chromium vẽ mép răng cưa, cắt phẳng đầu vì khung bao ôm sát nét: nối thêm đoạn ngang dài NOI ở cuối nét (không bao giờ vẽ tới), quy lại kênh d theo chiều dài mới.
const NOI = 9;
/** Sửa kênh d của thân các mũi p có chiều dài vẽ toi; đi kèm veNoi. */
export const thanNoi = (bp, cac, toi) => { const k = toi / (toi + NOI), o = { ...bp }; for (const p of cac) o[p + "tl"] = { ...o[p + "tl"], d: o[p + "tl"].d.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +((1 - k) / 1.01 + x * k).toFixed(4)) }; return o; };
export const veNoi = (ve, cac) => Object.fromEntries(Object.entries(ve).map(([s, v]) => [s, cac.reduce((x, p) => x.replace(new RegExp(`(data-part="${p}tl"[^>]* d="[^"]+)`), "$1h3h-6"), v)]));
const DUR = 950;
export default {
  y: "Hai mũi tên đứng hai đầu bập bênh: bên trái nhổm lên lấy đà, rồi ván lật, bên trái sụp xuống, bên phải bị bẩy vọt lên, cả hai ngả theo ván, chao ngược lại một nhịp nhỏ rồi cân bằng",
  spec: spec(DUR, thanNoi(haiMuiTen(DUR, XUONG, LEN, {
    mui: "150S -2, 166.67L -2, 266.67F 2.5, 300O 2.9, 400L 2.9, 583.33S -1.4, 750S .5, 900S 0", duoi: "150S -2, 166.67L -2, 283.33F 2, 333.33O 2.9, 400L 2.9, 600S -1.4, 766.67S .5, 900S 0",
    nghieng: "150S 5, 166.67L 5, 283.33F -8, 316.67O -9, 400L -9, 583.33S 4.5, 750S -1.5, 900S 0", cup: "166.67L 0, 266.67F 7, 333.33O -6, 483.33S 0",
  }, {
    mui: "166.67S -2, 200L -2, 300F 2.5, 333.33O 2.9, 416.67L 2.9, 600S -1.4, 766.67S .5, 900S 0", duoi: "166.67S -2, 200L -2, 316.67F 2, 366.67O 2.9, 416.67L 2.9, 616.67S -1.4, 783.33S .5, 900S 0",
    nghieng: "150S 5, 166.67L 5, 283.33F -8, 316.67O -9, 400L -9, 583.33S 4.5, 750S -1.5, 900S 0", cup: "200L 0, 300F 7, 366.67O -6, 516.67S 0",
  }), ["a", "b"], COC.toi), { tron: true }),
  ve: veNoi(veHai(XUONG, LEN, [["m10.2929 14.9596-2.2929 2.2929V4.3333c0-.5521-.4479-1-1-1s-1 .4479-1 1v12.9193l-2.2929-2.2929c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l4 4c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l4-4c.3907-.3907.3907-1.0235 0-1.414s-1.0235-.3907-1.414 0Z", "m21.7071 7.6263-4-4c-.3907-.3907-1.0235-.3907-1.414 0l-4 4c-.3907.3907-.3907 1.0235 0 1.414s1.0235.3907 1.414 0l2.2929-2.2929v12.9193c0 .5521.4479 1 1 1s1-.4479 1-1V6.7473l2.2929 2.2929c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929c.3907-.3907.3907-1.0235 0-1.414Z"], ["m10.2929 14.9596-2.2929 2.2929V4.3333c0-.5521-.4479-1-1-1s-1 .4479-1 1v12.9193l-2.2929-2.2929c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l4 4c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l4-4c.3907-.3907.3907-1.0235 0-1.414s-1.0235-.3907-1.414 0Z", "m21.7071 7.6263-4-4c-.3907-.3907-1.0235-.3907-1.414 0l-4 4c-.3907.3907-.3907 1.0235 0 1.414s1.0235.3907 1.414 0l2.2929-2.2929v12.9193c0 .5521.4479 1 1 1s1-.4479 1-1V6.7473l2.2929 2.2929c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929c.3907-.3907.3907-1.0235 0-1.414Z"]]), ["a", "b"]),
};
