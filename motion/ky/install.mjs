import { spec, net, khoet, den, mang, mo, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { chan, LONG, MAND } from "./desktop-arrow-down.mjs";
// ===== Dùng chung: màn hình hở mép trên có mũi tên cắm vào (install, install-2) =====
// Màn ("man") nhích, nghiêng quanh tâm; chân đế ("de") và cổ chân ("cot", dài lên trong lòng màn, bị màn che) là của desktop-arrow-down. Mũi tên vẽ bằng ve(part, d, them) để dùng cả cho lỗ khoét.
export const VIEN = "M16 3.6667H19C20.4733 3.6667 21.6667 4.86 21.6667 6.3333V14.3333C21.6667 15.8067 20.4733 17 19 17H5C3.5267 17 2.3333 15.8067 2.3333 14.3333V6.3333C2.3333 4.86 3.5267 3.6667 5 3.6667H8";
/** ten(style, ve): mũi tên; nen: mép trên của nền Outline Duo. Bản tô: phần tên trong màn là lỗ khoét, phần ló khỏi màn là màu 2. */
export const veCaiDat = (ten, nen = LONG) => {
  const c = (k) => (p, d, t) => net(p, d, k, t), denN = (p, d, t) => netDen(p, d, 2, t);
  return {
    outline: chan(1) + ten("outline", c(2)) + net("man", VIEN),
    "outline-duo": mang("man", nen, 2, 'opacity=".3"') + chan(1) + ten("outline", c(1)) + net("man", VIEN),
    fill: chan(2) + khoet(ten("fill", denN), mang("man", MAND), "f") + khoet(den("man", MAND), ten("fill", c(2)), "g"),
    "fill-duo": mang("man", MAND, 2, 'opacity=".4"') + chan(1, MAND) + ten("fill-duo", c(1)),
  };
};
// ===== install: mũi tên xoay quanh trục như đinh vít =====
const s = (n) => +n.toFixed(2), RAD = Math.PI / 180, DAI = 14;
const KIEU = { outline: ["", 13, 3.6667], fill: ["f", 13, 6.3333], "fill-duo": ["d", 14, 7.3333] };
const CANH = Math.hypot(3.3333, 3.3333), DAI_C = 6.2;
/** Hai cánh nhìn hơi từ trên xuống lúc xoay: cánh bên phải (h = 1) hẹp lại khi quay ngang, một cánh thấp xuống còn cánh kia nhấc lên. Chạy liền bằng góc và chiều dài (không đổi hình) nên màn tần số nào cũng chỉ thấy một đầu tên. */
const canh = (goc, h) => { const c = Math.abs(Math.cos(goc * RAD)), u = 3.3333 * (0.35 + 0.65 * c), v = 3.3333 - h * 0.8 * Math.sin(2 * goc * RAD); return { r: h * (Math.atan2(u, v) / RAD - 45), d: (1 - Math.hypot(u, v) / DAI_C) / 1.01 }; };
/** ten: { mui, duoi, duoif (đuôi ở hai bản tô), xoay (độ, kết thúc ở bội số của 180) }; man: { tx, ty, r }: mũi tên nghiêng theo r khi theo = 1. */
export const vanVit = (dur, ten, man, de, o = "12 10.3333") => {
  const f = (k, n = "tx") => (ten[k] ? doc(n, ten[k], dur) : () => 0), mui = f("mui"), xoay = f("xoay"), theo = f("theo"), r = doc("r", man.r ?? "0L 0", dur), tx = doc("tx", man.tx ?? "0L 0", dur), ty = doc("ty", man.ty ?? "0L 0", dur), op = yenDong(dur);
  const doiMoc = [1, 2, dur - 3, dur - 2], cn = (h) => ({ up: "ten", op: op.dong, ...khung(dur, `12 13`, "ten", (t) => canh(xoay(t), h), doiMoc) });
  const cho = (t) => ({ tx: theo(t) * tx(t), ty: mui(t) + theo(t) * ty(t), r: theo(t) * r(t) });
  const can = (k, y, d) => { const l = y - d, du = f(k); return { o, up: "ten", op: op.dong, ...khung(dur, o, "ten", (t) => ({ d: (1 - (l + mui(t) - du(t)) / (l + DAI)) / 1.01 }), [1, 2, dur - 3, dur - 2]) }; };
  return {
    spec: spec(dur, { man: { o, ...man }, de, cot: { o: "12 20.3333" }, ...nhe({ ten: khung(dur, o, undefined, cho), dy: { o, up: "ten", op: op.yen }, ca: cn(1), cb: cn(-1), cad: { ...cn(1), o: "12 14" }, cbd: { ...cn(-1), o: "12 14" }, cany: { o, up: "ten", op: op.yen }, can: can("duoi", 13, 3.6667), canf: can("duoif", 13, 6.3333) }) }, { tron: true }),
    ve: veCaiDat((k, ve) => { const [, y, d] = KIEU[k]; const e = k === "fill-duo" ? "d" : "", l = (DAI_C / CANH) * 3.3333; return ve("dy", `M15.3333 ${s(y - 3.3333)}L12 ${y}L8.6667 ${s(y - 3.3333)}`) + ve("ca" + e, `M12 ${y}L${s(12 + l)} ${s(y - l)}`, AN) + ve("cb" + e, `M12 ${y}L${s(12 - l)} ${s(y - l)}`, AN) + ve("cany", `M12 ${y}V${d}`) + ve(k === "outline" ? "can" : "canf", `M12 ${y}V${s(d - DAI)}`, AN); }),
  };
};
export default {
  y: "Mũi tên vặn ngược nửa vòng nhô lên, rồi xoáy vù vù như đinh vít ngập dần vào màn hình, tới lúc siết chặt thì kéo cả màn hình vặn nghiêng theo một cái, màn bật ngược lại rồi đứng thẳng trên cổ chân",
  ...vanVit(960, {
    mui: "190S -2.6, 215L -2.6, 480S 1.3, 560L 1.3, 740S -.3, 870G 0", duoi: "190S -2.4, 215L -2.4, 480S 1.6, 560L 1.6, 740S -.3, 870G 0", duoif: "190S -4.9, 215L -4.9, 480S 1.3, 560L 1.3, 740S -.3, 870G 0",
    xoay: "190S -180, 215L -180, 247S -167, 470L 156, 512S 180", theo: "430L 0, 470L 1",
  }, { r: "190S -2.5, 250L -2.5, 430S 1.5, 470F 2, 560O 9.5, 720S -3.5, 860G 0", ty: "430L 0, 520O .2, 720S -.3, 860G 0" },
  { o: "12 20.3333", sx: "460L 1, 540O 1.1, 720S .97, 860G 1" }),
};
