import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { gocNeo, veGocNeo, DAY } from "./scale-from-bottom-right.mjs";
// Ô góc là tờ giấy gấp chéo: hai chân chạy trước dọc hai cạnh trong khi đỉnh còn bị gấp (mép chéo thẳng), rồi đỉnh lật ra. Dáng ô [đỉnh, chân]; dáng khung [góc đối, hai vai].
export const moGap = (dur, { dinh, chan, goc, vai, nac = [0.5, 0.45, 0.35] }) => {
  const G = gocNeo("tren trai"), [n, f, d, u] = [dinh, chan, goc, vai].map((m) => doc("tx", m, dur));
  const A = dangNe(dur, "o", (t) => [n(t), f(t)], nac.slice(0, 2)), B = dangNe(dur, "k", (t) => [Math.max(d(t), n(t) - DAY), u(t)], [nac[2], nac[2]]);
  return { spec: spec(dur, { ...A.bp, ...B.bp }, { tron: true }), ve: veGocNeo(A, B, ([x, c], t) => G.o(c, [x, x], c, t), ([x, c], no) => G.khung([c, 0], [x, x], [0, c], no)) };
};
export default {
  y: "Mở tờ giấy gấp chéo: góc ô ở góc trên trái gập vào trong, hai chân chạy xa dọc hai cạnh kéo mép gấp căng thành một đường chéo, rồi nửa giấy lật phạch ra, góc nhọn bung tới góc dưới phải húc khung bật ra, rồi cả tờ gập về góc",
  ...moGap(920, {
    dinh: "130S -1.9, 300S -.6, 470G 8.3, 560L 8.3, 735S -.8, 850S 0", chan: "110S -.9, 125L -.9, 320G 6.2, 580L 6.2, 745S -.5, 850S 0",
    goc: "469L 0, 470L 2.2, 575L 2.2, 735S -.4, 850S 0", vai: "380L 0, 470S .5, 575L .5, 735S -.2, 850S 0",
  }),
};
