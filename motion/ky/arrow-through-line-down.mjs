import { spec, net, mo } from "./_dung.mjs";
import { tenManh, veManh } from "./arrow-down-to-line.mjs";
export const HINH = { mui: [12, 20.3333], huong: [0, 1], dai: 17.3333, toi: 24, canh: (14 / 3) * Math.SQRT2 };
/** Đường gốc bản tô lúc nghỉ [fill, fill-duo]. */
const TEN = [
  "m15.96 14.96-2.96 2.96V3c0-.552-.448-1-1-1s-1 .448-1 1V17.9187l-2.96-2.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l4.6667 4.6667c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.6667-4.6667c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0Z",
  "M11 3V17.9187L8.04 14.9587C7.6493 14.568 7.016 14.568 6.6253 14.9587 6.2347 15.3493 6.2347 15.9827 6.6253 16.3733L11.292 21.04C11.6827 21.4307 12.316 21.4307 12.7067 21.04L17.3733 16.3733C17.568 16.1787 17.6667 15.9227 17.6667 15.6667 17.6667 15.4107 17.5693 15.1547 17.3733 14.96 16.9827 14.5693 16.3493 14.5693 15.9587 14.96L12.9987 17.92V3C12.9987 2.448 12.5507 2 11.9987 2 11.4467 2 10.9987 2.448 10.9987 3H11Z",
];
/** Mũi tên và hai nửa vạch dưới lưng nó. vach: { tên bộ phận: đường vẽ từ đầu ngoài vào trong }. */
export const veXuyen = (H, T, vach) => {
  const V = (c) => Object.entries(vach).map(([k, d]) => net(k, d, c)).join(""), m = veManh(H, T);
  return { outline: V(2) + m.outline, "outline-duo": V(1) + m["outline-duo"], fill: V(2) + m.fill, "fill-duo": mo(0.4, V(2)) + m["fill-duo"].replace('<g data-lop="" opacity="0.4"></g>', "") };
};
/** Hai nửa vạch gập quanh đầu ngoài; mốc dương là gập xuống. Nửa dài (vd) nặng nên lắc chậm, nửa ngắn (vn) lắc nhanh. */
export const gapVach = (dai, ngan) => ({ vd: { o: "3.6667 11", r: dai }, vn: { o: "20.3333 11", r: ngan.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => `${-x}`) } });
const DUR = 950;
export default {
  y: "Mũi tên rướn ngược lên, hai cánh đội hai nửa vạch vểnh lên, rồi buông mình rơi tuột xuống kéo hai nửa vạch gập theo, vạch ngắn bật lại nhanh, vạch dài nặng hơn bật lại chậm, lắc lư rồi nằm ngang",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "190S -3.6, 220L -3.6, 330F 1.6, 375O 2.4, 480L 2.4, 680S -.4, 830S 0", duoi: "190S -1.7, 235L -1.7, 345F 1, 440O 4, 490L 4, 700S -.5, 850S 0", cup: "220L 0, 320F 10, 390O -5, 600S 2, 760S 0",
    }),
    ...gapVach("15L 0, 190S -36, 265L -36, 415G 36, 440L 36, 590S -18, 740S 7, 880S 0", "15L 0, 180S -44, 272L -44, 418S 44, 430L 44, 535S -24, 620S 12, 730S -5, 840S 0"),
  }, { tron: true }),
  ve: veXuyen(HINH, TEN, { vd: "M3.6667 11H12", vn: "M20.3333 11H16" }),
};
