import { haiToa } from "../ky/sidebar-left-3.mjs";
export default {
  y: "Hai toa tàu qua mối ray: toa nhỏ đi trước khuỵu xuống rồi xóc tung hẳn lên cao, toa nhỏ còn trên không thì toa lớn theo sau đã bị xóc tung lên, toa nhỏ rơi bịch xuống trước, toa lớn rơi sau, toa nhỏ nhún thêm một cái nhẹ rồi cả đoàn đứng thẳng hàng",
  ...haiToa(1020, {
    truoc: { ty: "130S 1, 155L 1, 345S -5.7, 490F .8, 595S -1, 705F 0", r: "155L 0, 340S 5.5, 490F 0", tx: "155L 0, 340S -.8, 490F 0" },
    sau: { ty: "245L 0, 340S .5, 365L .5, 555S -5.7, 700F .8, 815S -.5, 935S 0", r: "365L 0, 550S 5, 700F 0" },
  }),
};
