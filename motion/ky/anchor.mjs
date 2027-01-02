import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Thả neo: cán (vòng, thanh ngang, thân) cắm vào đáy móc; hai ngạnh là một cung mềm dài không đổi, uốn bằng toạ độ =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), R = 8.3333, D = Math.PI / 180;
const NGHI = "M21.6667 14.0413L20.3333 12C20.3333 16.6027 16.6027 20.3333 12 20.3333S3.6667 16.6027 3.6667 12L2.3333 14.0413";
const VONG = "M14.3333 4.6667A2.3333 2.3333 0 1 1 9.6667 4.6667A2.3333 2.3333 0 1 1 14.3333 4.6667Z", NGANG = "M9.6667 11H14.3333";
/** Hai ngạnh khép vào b phần (âm là bè ra): cung giữ nguyên độ dài, mấu nhọn xoay theo đầu cung. */
const nganh = ([b]) => {
  if (!b) return NGHI;
  const r = R / (1 + b), g = 90 * (1 + b) * D, x = r * Math.sin(g), y = 20.3333 - r * (1 - Math.cos(g)), q = 90 * b * D, [u, v] = [1.3333 * Math.cos(q) + 2.0413 * Math.sin(q), 2.0413 * Math.cos(q) - 1.3333 * Math.sin(q)], c = s(r);
  return `M${s(12 + x + u)} ${s(y + v)}L${s(12 + x)} ${s(y)}A${c} ${c} 0 0 1 12 20.33A${c} ${c} 0 0 1 ${s(12 - x)} ${s(y)}L${s(12 - x - u)} ${s(y + v)}`;
};
/** day: đáy móc (và cả cán) lên xuống; dau: vòng và thanh ngang dời thêm dọc cán, bù cho `day` thì cán ngắn lại; lac: cán lắc quanh đáy móc (độ); goc: hai ngạnh lắc theo; ngang: cả neo dạt ngang; khep: ngạnh khép. */
export const thaNeo = (dur, { day, dau, lac, goc, khep, ngang }, nac = 0.03) => {
  const K = doc("tx", khep, dur), P = dangNe(dur, "n", giuNac(dur, (t) => [K(t)], [nac]), [0.001], { o: "12 20.3333", up: "goc", tranh: [day, goc] });
  const O = "12 20.3333", can = { o: O, ty: day, r: lac, ...(ngang ? { tx: ngang } : {}) };
  const vong = (c) => net("dau", VONG, c), thanh = (c) => net("dau", NGANG, c), than = (c) => net("can", "M12 12V21.6667", c) + net("dau", "M12 7V16", c), moc = lopDang(P, nganh, "net");
  return {
    spec: spec(dur, { ...P.bp, goc: { o: O, ty: day, r: goc, ...(ngang ? { tx: ngang } : {}) }, can, dau: { o: O, up: "can", ty: dau } }, { tron: true }),
    ve: { outline: moc + than(1) + vong(2) + thanh(2), "outline-duo": mang("dau", VONG, 2, 'opacity=".3"') + moc + than(1) + vong(1) + thanh(1), fill: moc + than(1) + vong(2) + thanh(2), "fill-duo": mo(0.4, than(2), vong(2)) + moc + thanh(1) },
  };
};
export default {
  y: "Thả neo: đáy móc được kéo co lên sát thanh ngang, rồi buông cho lao xuống, hai ngạnh bị nước ép khép lại, đáy cắm phập xuống bùn thì hai ngạnh oằn bật ra, vòng và thanh ngang dúi xuống theo đà, cả cán lắc nghiêng quanh chỗ cắm rồi dựng thẳng lại",
  ...thaNeo(960, {
    day: "160S -2.8, 190L -2.8, 295F 1.1, 470L 1.1, 650G -.1, 800G 0", dau: "160S 1.8, 190L 1.8, 295F 0, 375O 1.9, 550G -.2, 720G 0", khep: "160S .05, 190L .05, 295F .2, 395O -.03, 550G .05, 720G 0",
    lac: "295L 0, 430O 13, 610S -6, 770S 2, 900S 0", goc: "295L 0, 430O 1, 610S -1, 770S 0",
  }),
};
