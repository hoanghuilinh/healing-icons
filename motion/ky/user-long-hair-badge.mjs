import { spec, net, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { nguoiToc } from "./user-long-hair.mjs";
const V = nguoiToc(["phai"]);
/** Khoét lo vào thân (bộ phận vai) của một hình người bản tô. */
export const khoetVai = (hinh, lo) => hinh.replace(/<path [^>]*data-part="vai"[^>]*\/>/, (m) => khoet(lo, m, "v"));
const NET = "M13 21.6667H16", TO = "M13 19.6667H16", TOF = "M13 19.6667H15.6667";
export default {
  y: "Một đầu ghim của thẻ ngực bật tuột ra, thẻ rơi nghiêng đu đưa trên ghim còn lại, người cúi xuống ngó thẻ, lọn tóc đổ theo, rồi thẻ được bấm tách về ngay ngắn, người ngẩng lên ưỡn ngực",
  spec: spec(960, (() => {
    const the = { r: "150G -4, 175L -4, 320S 58, 400S 34, 475S 55, 520S 52, 640S -5, 730O 0", s: "560L 1, 670P 1.15, 760L 1.15, 900G 1" };
    return {
      dau: { o: "12 14.6667", ty: "150G -.9, 190L -.9, 370G -1.2, 545L -1.2, 690G -1.6, 760L -1.6, 910G 0", tx: "190L 0, 370G 1.1, 545L 1.1, 690G -.2, 880G 0", r: "150G -4, 190L -4, 370G 13, 545L 13, 690G -4, 760L -4, 910G 0" },
      mai: { o: "12 8.6667", up: "dau", ty: "190L 0, 370G 1.3, 545L 1.3, 690G 0", tx: "150G -.5, 190L -.5, 370G 1.2, 545L 1.2, 690G -.4, 880G 0" },
      phai: { o: "19 12.3333", up: "dau", r: "220L 0, 420S 22, 560L 18, 730S -34, 850S 7, 920G 0" },
      vai: { o: "12 22.3333", ty: "150G -1, 190L -1, 370G -.9, 545L -.9, 690G -1.7, 760L -1.7, 910G 0" },
      the: { o: "13 21.6667", ty: "150G -.6, 180L -.6, 300G -1.6, 520L -1.6, 610G -.9, 760L -1, 910G 0", ...the }, thet: { o: "13 19.6667", ty: "150G -1, 180L -1, 290G -2.65, 550L -2.65, 640G -1.2, 760L -1.2, 910G 0", ...the },
    };
  })(), { tron: true }),
  ve: { outline: V.outline + net("the", NET, 2), "outline-duo": V["outline-duo"] + net("the", NET), fill: khoetVai(V.fill, netDen("thet", TOF)), "fill-duo": V["fill-duo"] + net("thet", TO) },
};
