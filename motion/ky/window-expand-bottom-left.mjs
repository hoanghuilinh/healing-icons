import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac, tenNe } from "./open-external.mjs";
// ===== Ô là con chó lì nằm trong hốc, mũi tên là người dắt; căn phòng bị đẩy rộng ra ở góc dưới trái =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), T = { chop: [7.6667, 16.3333], canh: [[7.6667, 12.3333], [11.6667, 16.3333]], duoi: [11.3333, 12.6667] };
/** e: góc dưới trái chạy ra mỗi trục; h: hai đầu hở rút lại, khe giãn ra. */
const khung = ([e, h]) => `M20.33 ${s(14.3333 + h)}V${s(17.6667 + e)}A2.67 2.67 0 0 1 17.67 ${s(20.3333 + e)}H${s(6.3333 - e)}A2.67 2.67 0 0 1 ${s(3.6667 - e)} ${s(17.6667 + e)}V6.33A2.67 2.67 0 0 1 ${s(6.3333 - e)} 3.67H${s(9.6667 - h)}`;
const dac = ([e]) => `M17.67 2.67A3.67 3.67 0 0 1 21.33 6.33V${s(17.6667 + e)}A3.67 3.67 0 0 1 17.67 ${s(21.3333 + e)}H${s(6.3333 - e)}A3.67 3.67 0 0 1 ${s(2.6667 - e)} ${s(17.6667 + e)}V6.33A3.67 3.67 0 0 1 ${s(6.3333 - e)} 2.67Z`;
const O = "M15.6667 11H17.6667C19.14 11 20.3333 9.8 20.3333 8.3333V6.3333C20.3333 4.8667 19.14 3.6667 17.6667 3.6667H15.6667C14.1933 3.6667 13 4.8667 13 6.3333V8.3333C13 9.8 14.1933 11 15.6667 11Z";
const OD = "M17.6667 2.6667H15.6667C13.6416 2.6667 12 4.3083 12 6.3333V8.3333C12 10.3584 13.6416 12 15.6667 12H17.6667C19.6917 12 21.3333 10.3584 21.3333 8.3333V6.3333C21.3333 4.3083 19.6917 2.6667 17.6667 2.6667Z";
/** e: mốc góc phòng từ lúc mũi nới tay (trước đó vách tự chạy theo mũi); h: như trên; o: { ra: ô rời góc mỗi trục, r: độ nghiêng }; ten: mốc mũi tên (mui, duoi dọc đường chéo); goc: cả khối. */
export const datCho = (dur, { e, h, o, ten, goc, nac = [0.15, 0.15], khe = 0.65 }) => {
  // Vách do mũi đẩy: tới lúc `e` bắt đầu nhả thì góc phòng chỉ chạy khi chóp mũi đã sát, sau đó mới theo mốc `e`.
  const [E0, K, M0] = [e, h, ten.mui].map((m) => doc("tx", m, dur)), tha = parseFloat(e), sat = M0(tha) * Math.SQRT1_2 - E0(tha), E = (t) => (t < tha ? Math.max(0, M0(t + 5) * Math.SQRT1_2 - sat) : E0(t)), am = o.ra.replace(/([LSOGF]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(-v).toFixed(3)}`);
  const F = dangNe(dur, "k", giuNac(dur, (t) => [E(t), K(t)], nac), [0.05, 0.05], { tranh: goc ? Object.values(goc) : [] });
  // Mũi bị vách chặn thì đuôi cũng chờ, thân không bao giờ ngắn dưới 4,6.
  const ne = (d) => tenNe(dur, T, { ...ten, duoi: d }, [{ P: F, ve: khung }], khe), M = ne(ten.duoi).mui, D = doc("tx", ten.duoi, dur), n = Math.round(dur * 0.12);
  const N = ne(Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${+t.toFixed(1)}L ${+Math.min(D(t), M(t) + 0.55).toFixed(3)}`).join(", ")), o_ = { o: "16.6667 7.3333", tx: am, ty: o.ra, r: o.r };
  return {
    spec: spec(dur, { ...(goc ? { root: { o: "12 12", ...goc } } : {}), ...F.bp, o: o_, ...nhe(N.bp) }, { tron: true }),
    ve: {
      outline: lopDang(F, khung, "net") + net("o", O, 2) + veTen(T, 2), "outline-duo": lopDang(F, khung, "net") + mo(0.3, mang("o", O, 2)) + net("o", O) + veTen(T, 1),
      fill: lopDang(F, khung, "net") + mang("o", OD, 2) + veTen(T, 2), "fill-duo": mo(0.4, lopDang(F, dac, "mang", 2)) + mang("o", OD) + `<g data-lop="" transform="translate(-.6667 .6667)">${veTen(T, 1)}</g>`,
    },
  };
};
export default {
  y: "Dắt con chó lì: mũi tên lùi lại sát ô, ô rúc sâu vào góc không chịu đi, mũi tên phóng chéo xuống đẩy toang góc phòng, ô bị giật phăng khỏi hốc, ngả người trì lại rồi lết theo, khe khung giãn rộng sau lưng nó, mũi tên vừa nới tay là ô chạy tót về góc",
  ...datCho(920, {
    e: "480L 1.7, 660S -.2, 800S 0", h: "290L 0, 395O 2, 490L 2, 680S -.2, 810S 0",
    o: { ra: "165S -.05, 245L -.05, 385S 2.9, 490L 2.9, 655S -.1, 790S 0", r: "165S 5, 245L 5, 335S 17, 455S -4, 520S -4, 655S 3, 790S 0" },
    ten: { mui: "165S -.9, 200L -.9, 335S 3.45, 385O 3.7, 480L 3.7, 680S -.4, 820S 0", duoi: "165S -.8, 205L -.8, 355S 3.4, 410O 3.7, 480L 3.7, 680S -.4, 820S 0" },
  }),
};
