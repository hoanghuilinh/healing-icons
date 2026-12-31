import { spec, net, mang } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
// Quay quanh trục dọc bằng co ngang cả thân (hẹp nhất 0,54), trục chao theo đà quay; đầu tròn nên giữ nguyên, chỉ lắc theo.
const tron = (y, r) => `M12 ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const THAN = "M16.7933 15.0133 15.24 10.096C15.0867 9.6093 14.6747 9.256 14.1707 9.176 13.5387 9.076 12.808 9.004 12 9.004 11.3893 9.004 10.6547 9.044 9.832 9.1747 9.3333 9.2533 8.916 9.6 8.7627 10.0813 8.4013 11.224 7.7027 13.4373 7.2027 15.02 7.0893 15.3773 7.2933 15.7507 7.6533 15.8547L9.3307 16.3333 9.6 21.7333C9.636 22.4427 10.2213 23 10.932 23H13.0627C13.7733 23 14.3587 22.4427 14.3947 21.7333L14.664 16.3333 16.3387 15.8547C16.7 15.752 16.904 15.3707 16.7907 15.0133H16.7933Z", THANT = "M15.9831 9.1292C15.7151 8.2785 15.0004 7.6625 14.1164 7.5212 12.5804 7.2785 11.3929 7.2931 9.8636 7.5358 8.9783 7.6745 8.2636 8.2851 7.9969 9.1291L6.2514 14.7185C6.1141 15.1505 6.1567 15.6079 6.3701 16.0039 6.5847 16.4025 6.9434 16.6905 7.3807 16.8159L8.3701 17.0985 8.6047 21.7825C8.6661 23.0265 9.6901 23.9999 10.9354 23.9999H13.0661C14.3113 23.9999 15.334 23.0265 15.3967 21.7825L15.6313 17.0972 16.6167 16.8159C17.054 16.6919 17.4127 16.4025 17.6273 16.0025 17.8433 15.6025 17.886 15.1439 17.7487 14.7105L15.9831 9.1292Z";
/** Quay quanh trục dọc: goc là góc quay theo mốc; con: bề ngang còn lại lúc quay ngang; nga: trục chao khi quay; nhun.tx: bước ngang trong lúc quay. */
export const quay = (dur, goc, nhun, { con = 0.54, nga = 6 } = {}) => {
  const g = doc("r", goc, dur), sy = doc("sy", nhun.sy, dur), ty = doc("ty", nhun.ty ?? "0L 0", dur), tx = doc("tx", nhun.tx ?? "0L 0", dur), R = Math.PI / 180;
  return { than: khung(dur, "12 24", undefined, (t) => { const c = Math.abs(Math.cos(g(t) * R)), s = Math.sin(g(t) * R); return { tx: tx(t) + s * 0.35, ty: ty(t) - 1.6 * Math.abs(Math.sin(nga * s * R)), r: nga * s, sx: (con + (1 - con) * c) * (1 + (1 - sy(t)) * 0.4), sy: sy(t) }; }) };
};
export default {
  y: "Người vặn mình lấy đà rồi bước ngang xoay gót một vòng, hai lần thon lại ở dáng nhìn nghiêng, dừng phắt nhìn thẳng, nhún gối một cái cho vững",
  spec: spec(900, {
    // Giữ lùi 0,18 khỏi mép khung lúc động.
    root: { o: "12 12", s: "3L .985, 897L .985, 900L 1" },
    ...quay(900, "160O -45, 590S 374, 730G 360", { tx: "160O -3, 200L -3, 570S 1.2, 750G 0", sy: "160O .9, 330G 1, 550L 1, 650O .93, 800G 1" }),
    dau: { o: "12 3.3333", ty: "160O 1.55, 330G .15, 550L .15, 660O 1.2, 810G 0", tx: "160O -3.9, 200L -3.9, 330G .1, 480G -1.2, 570S 1.4, 750G 0" },
  }, { tron: true }),
  ve: {
    outline: net("than", THAN) + net("dau", tron(3.3333, 2.3333), 2),
    "outline-duo": mang("dau", tron(3.3333, 2.3333), 2, 'opacity=".3"') + net("than", THAN) + net("dau", tron(3.3333, 2.3333)),
    fill: mang("than", THANT) + mang("dau", tron(3, 3), 2),
    "fill-duo": mang("than", THANT, 2, 'opacity=".4"') + mang("dau", tron(3, 3)),
  },
};
