import { spec, mang } from "./_dung.mjs";
const TRE = 65, HANG = [0, 1, 2], O = HANG.flatMap((h) => HANG.map((c) => ({ n: `c${h}${c}`, x: 4 + 8 * c, y: 4 + 8 * h, d: h + c })));
const cham = (x, y) => `M${x} ${y - 1.3333}a1.3333 1.3333 0 1 1 0 2.6667a1.3333 1.3333 0 1 1 0-2.6667Z`;
const ve = (phu) => O.map((o) => mang(o.n, cham(o.x, o.y), ...phu(o.d % 2))).join("");
export default {
  y: "Sóng nhún chạy chéo từ góc trên trái xuống góc dưới phải: từng đường chéo chấm chùng xuống, nẩy cao lên rồi đáp bẹp nhẹ và yên",
  spec: spec(820, Object.fromEntries(O.map(({ n, x, y, d }) => {
    const t = d * TRE, m = (...k) => (d ? `${t}L ${k[0]}, ` : "") + k.slice(1).map(([a, v]) => `${t + parseInt(a)}${a.at(-1)} ${v}`).join(", ");
    return [n, {
      o: `${x} ${y + 1.3333}`,
      ty: m(0, ["95O", 0.6], ["225S", -2.4], ["345F", 0.4], ["470G", 0]),
      sx: m(1, ["95O", 1.15], ["225S", 0.96], ["320F", 0.96], ["350L", 1.18], ["470G", 1]),
      sy: m(1, ["95O", 0.84], ["225S", 1.07], ["320F", 1.07], ["350L", 0.84], ["470G", 1]),
    }];
  }))),
  // Đường chéo lẻ (d là 1 hoặc 3) mờ ở Fill Duo, mang màu chính ở Outline và Fill, đúng hình gốc.
  ve: {
    outline: ve((le) => [le ? 1 : 2]),
    "outline-duo": ve(() => [1]),
    fill: ve((le) => [le ? 1 : 2]),
    "fill-duo": ve((le) => (le ? [2, 'opacity=".4"'] : [1])),
  },
};
