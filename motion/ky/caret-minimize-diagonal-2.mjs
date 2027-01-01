import { dao, hinhGoc, veGocs } from "./caret-maximize.mjs";
// Đôi cánh bướm: hai tam giác chụm góc vuông ở giữa, cùng gập quanh tâm icon về phía trên phải (r dương) hay dưới trái (r âm).
// vo(D, r, bay): r là góc vỗ của cánh trái trên (cánh kia ngược dấu), bay là quãng cả con bay về phía trên phải ở mỗi trục.
export const T = { a: hinhGoc([10, 10], [-1, -1], 6.1947), c: hinhGoc([14, 14], [1, 1], 6.1947) };
const P = {
  TT: { net: "M3.8053 10.3333H10c.184 0 .3333-.1493.3333-.3333V3.8053c0-.2973-.3587-.4453-.5693-.236L3.5693 9.764c-.2093.2093-.0613.5693.236.5693Z", to: "M10.5107 2.5733c-.5-.2093-1.0707-.0933-1.4533.2893L2.8613 9.0573c-.3827.3827-.496.9533-.2893 1.4533s.6907.8227 1.232.8227H10c.7347 0 1.3333-.5987 1.3333-1.3333V3.8053c0-.5413-.3227-1.0253-.8227-1.232Z" },
  DP: { net: "M20.1947 13.6667h-6.1947c-.184 0-.3333.1493-.3333.3333v6.1947c0 .2973.3587.4453.5693.236l6.1947-6.1947c.2093-.2093.0613-.5693-.236-.5693Z", to: "M20.1947 12.6667h-6.1947c-.7347 0-1.3333.5987-1.3333 1.3333v6.1947c0 .5413.3227 1.0253.8227 1.232.1667.0693.34.1027.512.1027.3467 0 .6853-.136.9413-.3907l6.1947-6.1947c.3827-.3827.496-.9533.2893-1.4533s-.6907-.8227-1.232-.8227Z" },
};
const doi = (m) => m.replace(/(\s)(-?)([\d.]+)\s*(?=,|$)/g, (_, c, d, v) => `${c}${d || +v === 0 ? "" : "-"}${v}`);
export const vo = (D, r, bay) => dao(D, [["c", T.c, { o: "12 12", r: doi(r), x: bay, y: doi(bay) }], ["a", T.a, { o: "12 12", r, x: bay, y: doi(bay) }]]);
export default {
  y: "Như con bướm: hai cánh giương lên về góc trên phải, quạt mạnh xuống, thân được nhấc bay chéo lên theo nhịp quạt, rồi khép cánh đậu lại",
  spec: vo(920, "150S 9, 180L 9, 335S -13, 365L -13, 530S 7, 725S -3, 875G 0", "150S -.8, 215L -.8, 455S 2, 500L 2, 765S -.25, 885G 0"),
  ve: veGocs([["c", T.c, P.DP, 2], ["a", T.a, P.TT, 1]]),
};
