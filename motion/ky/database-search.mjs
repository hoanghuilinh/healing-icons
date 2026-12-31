import { spec, net, mang, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { tru } from "./database-check.mjs";
import { truNe } from "./database-plus.mjs";
import { vongKinh } from "./pin-search.mjs";
import { theo } from "./pin-pen.mjs";
const KINH = "M18 21C19.6568 21 21 19.6573 21 18C21 16.3427 19.6568 15 18 15C16.3432 15 15 16.3427 15 18C15 19.6573 16.3432 21 18 21Z", CAN = "M20.12 20.12L22.3333 22.3333";
const KINHT = "M18 14C15.7911 14 14 15.7903 14 18C14 20.2097 15.7911 22 18 22C18.7419 22 19.4365 21.7981 20.032 21.4463L21.6263 23.0404C22.0167 23.4309 22.6499 23.4309 23.0404 23.0404C23.4309 22.6499 23.4309 22.0168 23.0404 21.6263L21.4463 20.032C21.7981 19.4365 22 18.7419 22 18C22 15.7903 20.2089 14 18 14ZM16 18C16 16.8951 16.8953 16 18 16C19.1047 16 20 16.8951 20 18C20 19.1049 19.1047 20 18 20C16.8953 20 16 19.1049 16 18Z";
const HINH = { day: "M3.6667 18.3333C3.6667 19.9721 7.3143 21.3032 11.8457 21.3328", giua: "M3.6667 12C3.6667 13.6184 7.2241 14.9368 11.6771 14.9977", vach: "M20.3333 5.6667V11.3999" };
const KHOI2 = "M13.7823 22.2675H15V16.9999H12C9.2697 17 6.7048 16.584 4.7465 15.8412C4.1722 15.6233 3.6112 15.3628 3.0978 15.0511C2.9128 14.9387 2.6667 15.0677 2.6667 15.2841V18.3333C2.6667 19.1528 3.1308 19.8009 3.6733 20.2628C4.2198 20.728 4.9516 21.1016 5.7686 21.3957C7.4112 21.9871 9.6144 22.3333 12 22.3333C12.608 22.3333 13.2042 22.3108 13.7823 22.2675Z";
/** Kính lia một vòng cạnh trụ. vong: tham số của vongKinh; r, s: dãy mốc nghiêng, phồng thêm; ty: ba tầng của trụ nhô lên khi kính qua. */
export const kinhTru = (dur, vong, { r, s }, ty, moc = []) => {
  const di = vongKinh(dur, vong), R = track("r", r, dur), S = track("s", s, dur);
  const kinh = khung(dur, "18 18", undefined, (t) => { const { r: q, ...d } = di(t); return { ...d, r: q + tai(R, t), s: tai(S, t) }; }, moc); delete kinh.up;
  const M = theo(dur, kinh), hinh = (t) => { const m = M(t); return [{ d: [m([18, 18])], r: 4 * m.s }, { d: [m([20.12, 20.12]), m([22.3333, 22.3333])], r: m.s }]; };
  return { ...truNe(dur, ty, HINH, hinh), kinh };
};
const DUR = 940, LO = (p) => den(p, "M18 12a6 6 0 1 0 0 12a6 6 0 1 0 0-12");
export default {
  y: "Kính lúp lia một vòng dọc bên hông trụ để dò rồi áp lại chỗ cũ, kính soi tới tầng nào thì tầng đó nhô lên: vành dưới, vành giữa, rồi mặt đĩa, kính đi qua thì tầng đó hạ xuống",
  spec: spec(DUR, kinhTru(DUR, { T0: 110, T1: 610, len: [0.7, -4], vao: [-1.5, -0.3], ra: 0.4, buong: 30, da: `2L -.16, ${DUR - 2}L -.16, ${DUR - 1}L 0` },
    { r: "110O -10, 260G 0, 480L 0, 620G -6, 740G 1, 840G 0", s: "110O .88, 270G 1.04, 440L 1.04, 620G .93, 780G 1" },
    { day: "160L 0, 260O -1.5, 420S .3, 540G 0", giua: "245L 0, 345O -1.8, 510S .4, 640G 0", dia: "310L 0, 410O -1.55, 600S .5, 740G 0" }, [2, DUR - 2, DUR - 1]), { tron: true }),
  ve: tru({ giua: chia(HINH.giua), day: chia(HINH.day), khoi2: KHOI2, ho: LO("day") + LO("kinh") + netDen("kinh", CAN, 5) }, (c, s) =>
    (s === "fill-duo" ? "" : net("vach", HINH.vach)) + (/fill/.test(s) ? mang("kinh", KINHT, c, 'fill-rule="evenodd"') : net("kinh", KINH + CAN, c))),
};
