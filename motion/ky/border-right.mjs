import { spec, net } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { luoi, veVien } from "./border-bottom.mjs";
// ===== Nam châm: vạch hít từng cột chấm, cột gần dính trước, mỗi cột tới nơi dồn vạch lùi một nấc; rồi nhả =====
const C = luoi((c) => c === 4), X = 20.3333, BUOC = 4.1667, LUI = 28, s3 = (n) => +n.toFixed(3) + 0;
/** dau: mốc vạch trước khi cột đầu dính; dinh: [[lúc cột gần thứ k dính, chỗ vạch lùi tới sau cú đó]] (k từ 1); bay: mỗi cột bay bao lâu; khe: bước giữa các cột khi dính; giu: lúc nhả; ve: [lúc về quá tay, quá bao nhiêu, lúc dội, dội bao nhiêu, lúc yên]; nhaV: mốc vạch sau khi nhả. */
export const hit = (dur, { dau, dinh, bay, khe, giu, ve, nhaV }) => {
  // Cột chạm lúc t thì cả chồng còn ở nấc cũ, rồi cùng lùi một nấc trong LUI ms.
  const L = dinh.at(-1)[1], L0 = +dau.split(" ").at(-1), truoc = (i) => (i ? dinh[i - 1][1] : L0), nac = (i0, d) => dinh.slice(i0).map(([t, v], i) => `${t}${d && !i ? "F" : "L"} ${s3(truoc(i0 + i) + d)}, ${t + LUI}S ${s3(v + d)}`).join(", ");
  const vach = `${dau}, ${nac(0, 0)}, ${giu}L ${L}, ${nhaV}`;
  const cot = Object.fromEntries([1, 2, 3, 4].map((k) => {
    const d = (BUOC - khe) * k, tre = (4 - k) * 14; // cột ngoài cùng nhả trước
    return [4 - k, `${dinh[k - 1][0] - bay[k - 1]}L 0, ${nac(k - 1, d)}, ${giu + tre}L ${s3(L + d)}, ${ve[0] + tre}G ${s3(-ve[1] * (0.6 + 0.13 * k))}, ${ve[2] + tre}S ${ve[3]}, ${ve[4] + tre * 0.5}S 0`];
  }));
  const V = doc("tx", vach, dur), A = doc("tx", cot[0], dur), W = 17.3333;
  return {
    spec: spec(dur, { vach: { o: "12 12", tx: vach }, nen: { o: "20.6667 12", tx: vach, sx: ghi((t) => (W + V(t) - A(t)) / W, dur) }, ...Object.fromEntries([0, 1, 2, 3].map((c) => [`c${c}`, { o: "12 12", tx: cot[c] }])) }),
    ve: veVien({ vach: (c) => net("vach", `M${X} 3.6667V${X}`, c), nen: '<path data-part="nen" data-color="color-2" style="fill:var(--hi-c2,currentColor)" d="M20.6667 3.3333H3.3333V20.6667H20.6667Z"/>', nhom: [0, 1, 2, 3].map((c) => [`c${c}`, C.filter((o) => o.c === c)]) }),
  };
};
export default {
  y: "Nam châm: vạch bên phải nhích ra rồi chồm vào, hút cột chấm gần nhất dính cạch vào nó, rồi cột kế, cột kế nữa lần lượt bay tới nối đuôi nhau, mỗi cột vừa chạm là dồn cả chồng với vạch lùi một nấc, cú cuối mạnh nhất, xong vạch nhả, các cột bật về giãn ra quá chỗ rồi yên",
  ...hit(900, { dau: "100S .7, 120L .7, 205S -1", dinh: [[240, -0.65], [290, -0.15], [340, 0.55], [390, 1.75]], bay: [62, 90, 125, 160], khe: 2.9, giu: 455, ve: [625, 0.8, 745, 0.2, 840], nhaV: "520S 2.1, 680S -.4, 800S 0" }),
};
