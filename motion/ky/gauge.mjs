import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { netDen } from "./file.mjs";
import { k60 } from "./repeat-2.mjs";
const so = (n) => +n.toFixed(4), RAD = Math.PI / 180;
const MAT = "M5.3453 20.3333H18.6547C20.5067 18.572 21.6667 16.0907 21.6667 13.3333 21.6667 7.9947 17.3387 3.6667 12 3.6667 6.6613 3.6667 2.3333 7.9947 2.3333 13.3333 2.3333 16.0907 3.4933 18.572 5.3453 20.3333Z";
const DIA = "M12 2.6667C6.1185 2.6667 1.3333 7.4519 1.3333 13.3333 1.3333 16.2767 2.5131 19.0201 4.6556 21.058 4.8417 21.2351 5.0885 21.3333 5.3451 21.3333H18.6549C18.9115 21.3333 19.1581 21.2351 19.3444 21.058 21.4869 19.0203 22.6667 16.2768 22.6667 13.3333 22.6667 7.4519 17.8815 2.6667 12 2.6667Z";
// Khe hở của thang đo luôn nằm giữa đầu kim: kim quay tới đâu, cung trái dài theo, cung phải rút lại tới đó. Góc tính từ đỉnh, xuôi kim đồng hồ.
// [bán kính, đầu cung trái, cuối cung phải, nửa khe]: bản nét và bản tô của hình gốc khác nhau một chút.
const N = { v: [5.6667, 237.995, 482.008, 45], f: [6.3333, 241.6, 478.4, 39.15] }, KIM0 = 315, DAI = 160;
const diem = (R, a) => `${so(12 + R * Math.sin(a * RAD))} ${so(13.3333 - R * Math.cos(a * RAD))}`;
/** Cung chẻ khúc 10 độ để nét vẽ dần không hụt. */
const cung = (R, a, b) => { const n = Math.ceil(Math.abs(b - a) / 10); return `M${diem(R, a)}` + Array.from({ length: n }, (_, i) => `A${R} ${R} 0 0 ${b > a ? 1 : 0} ${diem(R, a + ((b - a) * (i + 1)) / n)}`).join(""); };
const thang = (k, ve) => { const [R, a, b, h] = N[k]; return ve("yen", cung(R, a, KIM0 - h)) + ve("yen", cung(R, b, KIM0 + h)) + ve(k + "t", cung(R, a, a + DAI), AN) + ve(k + "p", cung(R, b, b - DAI), AN); };
const KIM = "M12 13.3333 7.8587 9.192", KIMF = "M12 13.3333 7.5252 8.8586";
const vien = (c) => net("kim", KIM, c) + thang("v", (n, d, t) => net(n, d, c, t));
/** kim: góc kim so với lúc nghỉ; root: cả mặt cân (gốc nên ở đế 12 21.3333). Mốc đếm bằng khung 60 Hz. */
export const canDo = (dur, kim, root) => {
  const g = doc("r", k60(kim), dur), n = Math.round(dur * 0.06), op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  const d = (f) => Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${+t.toFixed(3)}L ${so((1 - f(KIM0 + g(t)) / DAI) / 1.01)}`).filter((m, i, A) => !i || i === n || [A[i - 1], A[i + 1]].some((x) => x.split(" ")[1] !== m.split(" ")[1])).join(", ");
  return spec(dur, {
    root: Object.fromEntries(Object.entries(root).map(([k, m]) => [k, k === "o" ? m : k60(m)])),
    kim: { o: "12 13.3333", r: k60(kim) }, yen: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` },
    ...Object.fromEntries(Object.entries(N).flatMap(([k, [, a, b, h]]) => [[k + "t", { o: "12 12", op, d: d((x) => x - h - a) }], [k + "p", { o: "12 12", op, d: d((x) => b - x - h) }]])),
  }, { tron: true });
};
export const veCanDo = {
  outline: net("vo", MAT) + vien(2), "outline-duo": mang("vo", MAT, 2, 'opacity=".3"') + net("vo", MAT) + vien(1),
  fill: khoet(netDen("kim", KIMF) + thang("f", (n, d, t) => netDen(n, d, 2, t)), mang("vo", DIA)),
  "fill-duo": mang("vo", DIA, 2, 'opacity=".4"') + net("kim", KIMF) + thang("f", (n, d, t) => net(n, d, 1, t)),
};
export default {
  y: "Cân sức khoẻ: vật nặng đặt phịch lên, cả mặt cân lún bè trên đế phẳng, kim vọt sang phải quá đà, thang đo đầy theo kim, kim lắc nhỏ dần ở số cân, rồi vật được nhấc ra, mặt cân bật dậy và kim tụt về",
  spec: canDo(950, "6S -14, 17S 106, 22S 62, 27S 92, 31S 76, 40S -12, 47S 5, 54S 0", {
    o: "12 21.3333", sy: "6S 1.045, 11F .84, 16S .92, 21S .87, 31S .89, 37O 1.06, 44S .98, 52S 1", sx: "6S .98, 11F 1.09, 16S 1.045, 21S 1.07, 31S 1.06, 37O .97, 44S 1.01, 52S 1",
  }),
  ve: veCanDo,
};
