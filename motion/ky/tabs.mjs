import { spec, net, khoet, den, AN } from "./_dung.mjs";
import { the, veTabs } from "./tabs-plus.mjs";
const VIEN = "M21 8.3333V17.6667C21 19.14 19.8067 20.3333 18.3333 20.3333H5.6667C4.1933 20.3333 3 19.14 3 17.6667V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667H9V8.3333Z";
const goc = veTabs(VIEN, () => "", "");
const DUR = 920;
export default {
  y: "Thẻ giữa rồi thẻ phải bị nhấn thụt xuống sau cửa sổ và bật lên lần lượt như hai phím đàn, cửa sổ lún nghiêng theo từng phím",
  spec: spec(DUR, {
    than: { o: "8 20.3333", ty: "145O .7, 230G .2, 335O 1.3, 365L 1.3, 530O -.4, 720G .15, 870G 0", r: "145O .8, 230G .3, 335O 2.6, 365L 2.6, 530O -1, 720G .3, 870G 0" },
    ...the(DUR, "145O 1.1, 180L 1.1, 330O -1.8, 380L -1.8, 560G .4, 720G 0", "185L 0, 335O 1.1, 365L 1.1, 525O -2, 580L -2, 740G .4, 880G 0"),
  }, { tron: true }),
  ve: {
    ...goc,
    outline: net("tab", "M9 3.6667H18.3333a2.6667 2.6667 0 0 1 2.6667 2.6667V8.3333", 2) + net("tab", "M15 3.6667V8.3333", 2) + khoet(den("than", "M-12 8.3333H36V36H-12z"), net("ta", "M9 14.6667V3.6667H15V14.6667", 2, AN) + net("tb", "M15 14.6667V3.6667H18.3333a2.6667 2.6667 0 0 1 2.6667 2.6667V14.6667", 2, AN), "s") + net("than", VIEN),
  },
};
