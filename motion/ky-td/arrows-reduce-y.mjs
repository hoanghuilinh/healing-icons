import goc, { nen } from "../ky/arrows-reduce-y.mjs";
export default {
  y: "Tên trên bay vọt lên cao rồi rơi như búa nện trúng mũi tên dưới, tên dưới bị đóng lún sâu và ngắn lại như lò xo, rồi bung lên hất tên trên bay ngược về",
  spec: nen(960,
    { mui: "200S -4.7, 230L -4.7, 370F 1.5, 460O 5.4, 500L 5.4, 660G -3.4, 840G .5, 940G 0", duoi: "200S -4.7, 230L -4.7, 370F 1.5, 460O 5.4, 500L 5.4, 660G -3.4, 840G .5, 940G 0", xoe: "200S 5, 230L 5, 370F -8, 460O 14, 500L 14, 660G -9, 840G 2, 940G 0" },
    { mui: "370L 0, 460O -4.8, 500L -4.8, 640G 1.3, 820G -.2, 940G 0", duoi: "370L 0, 460O -3, 500L -3, 640G .9, 820G -.1, 940G 0", xoe: "370L 0, 460O 18, 500L 18, 640G -9, 820G 1, 940G 0" }),
  ve: goc.ve,
};
