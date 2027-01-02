import { spec, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { veDivider, chamHang } from "./divider-x.mjs";
// Chấm lăn đúng một bước: chấm cuối (c5) ra khỏi đầu phải thì thu lại, chấm chờ (c0) mọc ở đầu trái, nên lúc nào cũng đủ năm chấm cách đều.
const X = [-0.5, 3.6667, 7.8333, 12, 16.1667, 20.3333];
/** tren, duoi: kênh của hai khối; lan: dãy mốc tx của hàng chấm (đi tới 4,1667); ra, vao: khung hình lúc hàng chấm đi và về đổi chấm đầu cuối. */
export const conLan = (dur, { tren, duoi, lan, ra, vao }) => {
  const k = (o, b) => ({ o, ...Object.fromEntries(Object.entries(b).map(([n, m]) => [n, k60(m)])) });
  return spec(dur, {
    a: k("12 5.6667", tren), b: k("12 18.3333", duoi), ...Object.fromEntries(X.map((x, i) => [`c${i}`, k(`${x} 12`, { tx: lan })])),
    c5: k(`${X[5]} 12`, { tx: lan, s: `0L 1, ${ra}L 1, ${ra + 4}S 0, ${vao}L 0, ${vao + 4}S 1`, op: `0L 1, ${ra + 4}L 1, ${ra + 4.1}L 0, ${vao - 0.1}L 0, ${vao}L 1` }),
    c0: k(`${X[0]} 12`, { tx: lan, s: `0L 0, ${ra}L 0, ${ra + 4}S 1, ${vao}L 1, ${vao + 4}S 0`, op: `0L 0, ${ra - 0.1}L 0, ${ra}L 1, ${vao + 4}L 1, ${vao + 4.1}L 0` }),
  });
};
export const veLan = veDivider(false, (c) => X.map((x, i) => chamHang(`c${i}`, x, 12, c, i ? "" : AN)).join(""));
export default {
  y: "Ray con lăn: hai khối ép xuống kẹp lấy hàng chấm, khối trên trượt sang phải, khối dưới trượt ngược sang trái, năm chấm lăn đi đúng một bước, chấm đầu phải lăn khuất thì chấm mới mọc ở đầu trái, rồi tất cả phanh lại và lăn ngược về",
  spec: conLan(950, {
    tren: { tx: "8S -1.2, 9L -1.2, 21S 2.5, 29L 2.5, 41S -.4, 50S 0", ty: "8S 1.1, 31L 1.1, 39S -.5, 48S 0" }, duoi: { tx: "8S 1.2, 9L 1.2, 21S -2.5, 29L -2.5, 41S .4, 50S 0", ty: "8S -1.1, 31L -1.1, 39S .5, 48S 0" },
    lan: "8S -.5, 9L -.5, 22S 4.1667, 29L 4.1667, 41S -.3, 50S 0", ra: 14, vao: 33,
  }),
  ve: veLan,
};
