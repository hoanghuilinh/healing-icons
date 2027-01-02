import { matTrong } from "../ky/grid-system-2.mjs";
// Ba ô trên rơi về ở khung 29, 35, 41: mỗi ô rơi trúng đâu thì ô giữa bên dưới bị dìm phía đó và mặt trống võng thêm một nhịp.
export default {
  y: "Một tiếng trống rồi ba tiếng đáp: mặt trống bị gõ thật sâu rồi bật mạnh, ba ô trên bay vọt khỏi nóc vừa bay vừa lộn một phần tư vòng, rơi xuống lần lượt trái, giữa, phải, mỗi ô rơi dìm hàng giữa chúi về phía đó và trống dội thêm một tiếng",
  ...matTrong(1050, {
    t: { ty: "7S 2.7, 8L 2.7, 15S -2, 17L -2, 24S 0, 29L 0, 32O 1.2, 35S .2, 38O 1.2, 41S .2, 44O 1.2, 51S -.2, 59S 0", r: "8L 0, 29L 0, 32O -3, 38O 0, 41L 0, 44O 3, 54S 0" },
    d: { ty: "2L 0, 9S 1.6, 9.5L 1.6, 16S -2.6, 18L -2.6, 27S -.3, 29L 0, 32O 1.1, 35S .2, 38O .9, 43S -.1, 52S 0", r: "2L 0, 9S 0, 27S 0, 29L 0, 32O -6, 35L -5, 38O 5, 45S 0" },
    e: { ty: "2L 0, 9S 1.6, 9.5L 1.6, 16S -2.6, 18L -2.6, 27S 0, 35L 0, 38O .9, 41S .2, 44O 1.1, 49S -.1, 57S 0", r: "2L 0, 9S 0, 27S 0, 35L 0, 38O -5, 41L -4, 44O 6, 52S 0" },
    a: { ty: "4L 0, 11S .7, 12L .7, 20O -5.2, 21L -5.2, 29F -.2, 32O 1.1, 37S -.5, 45S 0", r: "12L 0, 28S -90", tx: "12L 0, 20S -.4, 29S 0" },
    b: { ty: "4L 0, 11S .7, 12L .7, 23O -5.9, 26L -5.9, 35F -.2, 38O 1, 43S -.5, 51S 0", r: "13L 0, 33S 90" },
    c: { ty: "4L 0, 11S .7, 12L .7, 25O -5.4, 31L -5.4, 41F -.2, 44O 1.1, 49S -.5, 58S 0", r: "15L 0, 38S 90", tx: "12L 0, 23S .4, 39S 0" },
  }),
};
