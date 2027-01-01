import goc, { bam } from "../ky/caret-right.mjs";
export default {
  y: "Như nút phát bị bấm đúp: ấn tách một cái phồng trả, ấn tách cái nữa sâu hơn, nhả ra thì bật phồng, mũi vươn dài kéo cả thân phóng vút sang phải rồi dồn thân phanh lại",
  spec: bam(1020, {
    lun: "0L 0, 90S .13, 185S -.05, 290S .19, 325L .19, 425S -.09, 560S 0", tx: "345L 0, 560S 5.9, 610L 5.9, 885S -.4, 995G 0",
    mui: "350L 0, 455S -1.7, 575S .4, 710G 0", sau: "440L 0, 585S 1.6, 800S -.3, 920G 0",
  }, [1, 921]),
  ve: goc.ve,
};
