import goc, { om } from "../ky/follow-obj-down.mjs";
const DUR = 1060;
export default {
  y: "Mũi tên nhảy vọt lên cao rồi bổ nhào xuống tấm đệm, cả tấm đệm bị ấn chìm theo, hai đầu vểnh cao gập lại ôm trọn mũi tên như hai cánh tay, rồi đệm duỗi phắt ra oằn quá đà, hất mũi tên bay lên, mũi tên rơi về nhún nhẹ",
  spec: om(DUR, {
    mui: "180S -4.5, 205L -4.5, 330F 1.7, 425O 5.6, 520L 5.6, 665O -3.2, 850S .5, 1000S 0", duoi: "180S -4.3, 210L -4.3, 340F 1.9, 450O 7.1, 520L 7.1, 660O -3.4, 855S .7, 1010S 0", cup: "205L 0, 315S 9, 410O 5, 520L 5, 660S 6, 850S 0",
  }, { doc: "330L 0, 425O 3.95, 520L 3.95, 660O -1, 850S .4, 1000S 0", cong: "330L 0, 485S 6.8, 525L 6.8, 700S -2.2, 850S .8, 990S 0" }),
  ve: goc.ve,
};
