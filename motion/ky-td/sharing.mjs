import { hich, VE } from "../ky/sharing.mjs";
const r = "183.333S -6, 216.667L -6, 383.333O 14, 450L 14, 633.333S -5, 816.667S 2, 950S 0", ty = "183.333S 2.4, 216.667L 2.4, 383.333O -3.6, 450L -3.6, 633.333F 2, 816.667S -.5, 950S 0", tx = "183.333S .3, 216.667L .3, 366.667O -4.5, 450L -4.5, 633.333S .2, 816.667S 0";
const am = (m) => m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => -x || 0);
export default {
  y: "Quả bóng thụp sâu rồi bật nhảy vọt lên chen giữa hai mũi tên, hất cả hai văng ra hai phía cùng lúc, khựng trên cao, rơi phịch xuống lún bẹp, hai mũi tên đậu lại lên vai",
  spec: hich(1000, {
    bong: { ty: "183.333S 3.2, 216.667L 3.2, 400O -7, 450L -7, 600F 1.2, 683.333O 2.9, 816.667S -.7, 950S 0", sy: "183.333S .8, 216.667L .8, 300O 1.14, 400S 1, 600S 1.1, 683.333O .8, 816.667S 1.05, 950S 1", sx: "183.333S 1.13, 216.667L 1.13, 300O .9, 400S 1, 600S .94, 683.333O 1.13, 816.667S .97, 950S 1" },
    trai: { tx, ty, r }, phai: { tx: am(tx), ty, r: am(r) },
  }),
  ve: VE,
};
