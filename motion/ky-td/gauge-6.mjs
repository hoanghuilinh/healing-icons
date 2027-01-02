import { spec } from "../ky-td/_td.mjs";
import { veNhip, phimCham } from "../ky/gauge-6.mjs";
const DUR = 1100, GOC = "116.667S 9, 316.667S -27, 333.333L -27, 550S 27, 566.667L 27, 766.667S -18, 933.333S 7, 1066.667S 0";
export default {
  y: "Máy gõ nhịp bản tự do: kim lắc bên này thì cả đồng hồ tròn lăn nghiêng nhún nhảy sang bên kia, mỗi nhịp một bước nhảy, các chấm bật ra theo kim như phím đàn, rồi lăn nhỏ dần về đứng thẳng",
  spec: spec(DUR, {
    root: {
      o: "12 12", r: "116.667S -4, 333.333S 14, 566.667S -14, 783.333S 7, 950S -2, 1066.667S 0", tx: "116.667S -.7, 333.333S 3.6, 566.667S -3.6, 783.333S 1.7, 950S -.3, 1066.667S 0",
      ty: "116.667L 0, 225O -3.4, 333.333F 0, 350L 0, 458.333O -4.7, 566.667F 0, 583.333L 0, 683.333O -2.3, 783.333F 0",
    },
    kim: { o: "12 19.6667", r: GOC }, ...phimCham(DUR, GOC),
  }),
  ve: veNhip,
};
