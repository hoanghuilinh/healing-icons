import { menu, dongHai, veMenu, YT, YD } from "./menu-arrow-left.mjs";
/** Một vạch tốc độ: vạch cũ co lấy đà, phụt khỏi bên phải ở `t0`, vạch mới mọc từ lề trái chạy theo. lui: co lại; ra: chỗ vạch cũ tan, cách đầu phải lúc nghỉ; qua: vạch mới dài quá cỡ. */
export const vut = (dur, ten, y, { t0, lui, le, ra, qua, dai = 1 }) => {
  const k = (n) => Math.round(t0 + n * dai), tan = k(144), moc = k(122), het = k(560);
  return {
    ...dongHai(dur, 1, ten, y, { goc: `170S ${-le}, ${k(25)}L ${-le}, ${k(138)}F ${9.15 + ra}, ${dur}L ${9.15 + ra}`, ngon: `170S ${-lui}, ${t0}L ${-lui}, ${k(125)}F ${ra}, ${dur}L ${ra}`, hien: `0L 0, 1L 1, ${tan}L 1, ${tan + 1}L 0`, ro: `${k(106)}L 1, ${tan}L .55, ${dur}L .55` }),
    ...dongHai(dur, 1, ten + "m", y, { ngon: `0L -8, ${moc}L -8, ${k(275)}O ${qua}, ${k(320)}L ${qua}, ${het - 110}G ${-0.25 * qua}, ${het}G 0`, hien: `0L 0, ${moc}L 0, ${moc + 1}L 1, ${dur - 3}L 1, ${dur - 2}L 0`, ro: `0L .6, ${moc}L .6, ${moc + 20}L 1` }),
  };
};
export const veVut = veMenu(1, [["t", YT], ["tm", YT], ["d", YD], ["dm", YD]]);
const DUR = 900;
export default {
  y: "Ba dòng rụt về lề trái lấy đà, rồi phóng đi như vạch tốc độ: dòng trên vụt qua bên phải rồi tan, mũi tên vọt theo, dòng dưới vụt sau cùng, vệt mới nối nhau chạy ra từ lề trái, mũi tên trôi về",
  spec: menu(DUR, 1,
    { mui: "175S -4, 225L -4, 345F 1.2, 385O 1.75, 480L 1.75, 680G -.45, 820G 0", duoi: "175S -.9, 250L -.9, 380F 4.5, 425O 5.6, 480L 5.6, 690G -.4, 830G 0" },
    vut(DUR, "t", YT, { t0: 195, lui: 3.6, le: 0.9, ra: 8.4, qua: 1.8 }), vut(DUR, "d", YD, { t0: 275, lui: 3.6, le: 0.9, ra: 8.4, qua: 1.8 })),
  ve: veVut,
};
