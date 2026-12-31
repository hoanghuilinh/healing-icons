import { spec } from "./_td.mjs";
import goc, { vaiDu } from "../ky/user-phone.mjs";
export default {
  y: "Ống nghe ngả sâu lấy đà rồi vung bổng lên thành một vòng cung rộng, to ra khi áp vào tai, người ngả hẳn ra nhường rồi ngoẹo đầu kẹp máy, nghe gật gù, xong thì gác máy xuống nảy một cái",
  spec: spec(1000, {
    ong: { o: "18.5 17.5", r: "125G 20, 160L 20, 405S -140, 470S -128, 535S -143, 585L -143, 805S 9, 910G 0", tx: "125G .4, 160L .4, 280S .3, 405S 4.3, 585L 4.3, 695S .3, 805S 0", ty: "125G 1.8, 160L 1.8, 405S -11.6, 585L -11.6, 805S 1.2, 910G 0", s: "160L 1, 405S 1.15, 585L 1.15, 805S .96, 910G 1" },
    ...vaiDu({ o: "12 22.6667", tx: "140G .3, 275S -3, 405S .6, 600L .6, 700S -3, 815S 0", r: "140G 2, 275S -5, 415S 6, 595L 6, 710S -4, 830S 0", sy: "140G .95, 275S 1.03, 415S .96, 595L .96, 710S 1" }, [345, 460, 550, 625]),
    dau: { o: "12 6", tx: "125G 1, 275S -4.4, 415S 1.6, 595L 1.6, 700S -4, 840S .4, 920G 0", ty: "125G .6, 275S 0, 415S .7, 480S -.4, 545S .8, 605L .8, 700S 0, 840S .3, 920G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
