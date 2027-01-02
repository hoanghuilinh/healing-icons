import { gachRoi } from "../ky/ballot-rect.mjs";
const { Y, ...moi } = gachRoi(960, {
  roi: "150S -3.4, 175L -3.4, 325F 2.6, 400L 12, 440L 12, 625S -2.6, 790S .4, 900S 0", lun: "325L 0, 408O 5.4, 440L 5.4, 615S -1, 770S .2, 890S 0",
  xoay: "70L 0, 290G 90",
  bep: ["290L 0, 321L -.1, 390O 1.15, 430L 1.15, 570S -.35, 740S .15, 870S 0", "323L 0, 390O 1.15, 440L 1.15, 590S -.3, 750S .1, 870S 0"],
  d0: { r: "305L 0, 430O -20, 465L -20, 630S 9, 790S -2.5, 920S 0", tx: "305L 0, 430O 1, 465L 1, 630S 0" },
  d1: { tx: "362L 0, 440O 3.6, 480L 3.6, 660S -.5, 820S 0", r: "362L 0, 440O 9, 610S -4, 780S 0", ty: "330L 0, 440O 1.2, 610S -.4, 780S 0" },
});
export { Y };
export default { y: "Xếp gạch: ô trên nhảy lên lật một phần tư vòng giữa không trung rồi rơi nện ô dưới xuống thấp hẳn, hai ô bẹp bè ra sát nhau, sườn ô dưới hích dòng dưới văng sang phải, dòng trên mất chỗ tựa trĩu xuống, rồi hai ô nẩy về hàng của mình", ...moi };
