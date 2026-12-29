import { spec, net, mang } from "./_dung.mjs";
const TIM = "M8.529 15.222c.297.155.644.155.941 0 1.57-.819 6.529-3.787 6.529-8.613a3.847 3.847 0 0 0-3.826-3.859A3.88 3.88 0 0 0 9 4.47a3.88 3.88 0 0 0-3.173-1.72 3.847 3.847 0 0 0-3.826 3.859c0 4.826 4.959 7.794 6.529 8.613Z";
const KHOI = "M12.164 2A4.62 4.62 0 0 0 9 3.306 4.64 4.64 0 0 0 5.822 2c-2.53.015-4.582 2.084-4.572 4.609 0 5.253 5.306 8.429 6.932 9.278a1.77 1.77 0 0 0 1.635 0c1.626-.848 6.933-4.024 6.933-9.275.009-2.528-2.042-4.597-4.586-4.612";
// Quả tim thật vặn nhẹ khi bóp, nên mỗi nhịp có xoay; nhịp đầu mạnh, nhịp sau nhẹ.
export default {
  y: "Tim bóp vặn lại rồi đập mạnh một nhịp, thêm một nhịp nhẹ, rồi yên",
  spec: spec(960, {
    than: { o: "9 9.6", sx: "130O .9, 270O 1.11, 420G .93, 550O 1.06, 760G .99, 900G 1", sy: "130O .84, 270O 1.12, 420G .91, 550O 1.06, 760G .99, 900G 1", r: "130O -6, 270O 4, 420G -3, 550O 1.5, 760G 0" },
  }),
  ve: {
    outline: net("than", TIM),
    "outline-duo": mang("than", TIM, 2, 'opacity=".3"') + net("than", TIM),
    fill: mang("than", KHOI),
    "fill-duo": mang("than", KHOI, 2, 'opacity=".4"'),
  },
};
