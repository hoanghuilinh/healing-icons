import { spec } from "./_td.mjs";
import goc, { vaiDu } from "../ky/user-phone.mjs";
export default {
  y: "Ống nghe ngả sâu lấy đà rồi vung bổng lên thành một vòng cung rộng, to ra khi áp vào tai, người ngả hẳn ra nhường rồi ngoẹo đầu kẹp máy, nghe gật gù, xong thì gác máy xuống nảy một cái",
  spec: spec(1000, {
    ong: { o: "18.5 17.5", r: "115G 20, 140L 20, 380S -140, 435S -128, 485S -143, 500L -143, 718S 7, 830G 0", tx: "115G .4, 140L .4, 260S .3, 380S 4.3, 500L 4.3, 610S .3, 718S 0", ty: "115G 1.8, 140L 1.8, 380S -11.6, 500L -11.6, 718S 1.2, 830G 0", s: "140L 1, 380S 1.15, 500L 1.15, 718S .96, 830G 1" },
    ...vaiDu({ o: "12 22.6667", tx: "125G .3, 255S -3, 385S .6, 515L .6, 612S -3, 725S 0", r: "125G 2, 255S -5, 395S 6, 510L 6, 622S -4, 740S 0", sy: "125G .95, 255S 1.03, 395S .96, 510L .96, 622S 1" }, [322, 420, 462, 542]),
    dau: { o: "12 6", tx: "115G 1, 255S -4.4, 395S 1.6, 510L 1.6, 612S -4, 750S .4, 840G 0", ty: "115G .6, 255S 0, 395S .7, 445S -.4, 495S .8, 518L .8, 612S 0, 750S .3, 840G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
