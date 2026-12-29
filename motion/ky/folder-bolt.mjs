import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Vỏ thư mục cho folder-bolt, folder-alert, folder-ban: hình lấy đúng folder-check, chỉ khác chỗ nét dừng lại quanh dấu.
const TRUOCT = "M4.25 6h9.5a2.75 2.75 0 0 1 2.75 2.75v4.5A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75v-4.5A2.75 2.75 0 0 1 4.25 6", TRUOCD = "M1.5 6.5h15v6.75A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75z";
const LUNGT = "M15.75 9.844a.75.75 0 0 1-.75-.75V6.25C15 5.561 14.439 5 13.75 5H8.364a.75.75 0 0 1-.585-.281l-.603-.752a1.24 1.24 0 0 0-.975-.467H4.25C3.561 3.5 3 4.061 3 4.75v4a.75.75 0 0 1-1.5 0v-4A2.753 2.753 0 0 1 4.25 2h1.951c.838 0 1.62.375 2.145 1.029l.378.471h5.026a2.753 2.753 0 0 1 2.75 2.75v2.844a.75.75 0 0 1-.75.75";
const LUNGD = "M4.25 2A2.75 2.75 0 0 0 1.5 4.75V6.5h.08v3h14.84v-3h.08v-.25a2.75 2.75 0 0 0-2.75-2.75H8.724l-.378-.472A2.75 2.75 0 0 0 6.201 2z";
/** Thư mục ở bốn style, chưa có dấu. y: cạnh phải dừng ở đâu, x: cạnh đáy dừng ở đâu, nen: nền nhạt của hình gốc outline-duo, ho: khoảng hở quanh dấu (chuỗi hình đen). Bộ phận: than, lung, truoc. */
export const thuMuc = ({ y, x, nen, ho }) => {
  const lung = net("lung", `M2.25 8.75v-4a2 2 0 0 1 2-2h1.951a2 2 0 0 1 1.56.748l.603.752h5.386a2 2 0 0 1 2 2V${y}`), truoc = net("truoc", `M${(13.75 + Math.sqrt(4 - (8.75 - y) ** 2)).toFixed(3)} ${y}A2 2 0 0 0 13.75 6.75h-9.5a2 2 0 0 0-2 2v4.5a2 2 0 0 0 2 2H${x}`);
  return {
    outline: lung + truoc,
    "outline-duo": khoet(ho, mang("truoc", nen, 2, 'opacity=".3"')) + lung + truoc,
    fill: khoet(ho, mang("lung", LUNGT) + mang("truoc", TRUOCT)),
    "fill-duo": khoet(ho, mang("truoc", TRUOCD, 2, 'opacity=".4"')) + khoet(ho + den("truoc", TRUOCD), mang("lung", LUNGD), "b"),
  };
};
/** Ghép vỏ với dấu: dau(màu, đặc?) trả về hình dấu. */
export const ghep = (vo, dau) => ({ outline: vo.outline + dau(2), "outline-duo": vo["outline-duo"] + dau(1), fill: vo.fill + dau(2, true), "fill-duo": vo["fill-duo"] + dau(1, true) });

// Dấu tia sét dùng chung cho các họ (house-bolt, calendar-bolt...): tâm (x, y), cao là nửa chiều cao chưa tính nét; bốn style cùng một hình.
export const SET = (x, y, cao = 3.25) => `M${x + 0.667} ${y + 0.25}H${x - 2}L${x + 0.25} ${y - cao}L${x - 0.667} ${y - 0.25}H${x + 2}L${x - 0.25} ${y + cao}Z`;
export const veSet = (d, c) => mang("set", d, c) + net("set", d, c);
/** Khoảng hở 1,5 quanh tia sét: phần đi theo tia sét, phần đứng yên theo thân (nhỏ hơn 0,15 để hai mép không chồng khít), và phần setn đi nửa đường (danh với rx, ry chia đôi) nối hai phần kia cho mép không gãy bậc. */
export const hoSet = (d, than = "truoc") => [["set", 4.5], ["setn", 4.35], [than, 4.2]].map(([p, w]) => den(p, d, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`)).join("");
/** Tia sét rút lên, ngả ra sau, rồi đánh thẳng xuống lúc T, giật thêm một nhát nhẹ lúc T + 190. day: chân tia sét; rx, ry: rút đi bao xa; ng: góc ngả; le: lùi khỏi mép khung trong lúc động. */
export const danh = (dur, x, day, T, { rx = -0.8, ry = -2.5, ng = -7, le = 0.12 } = {}) => {
  const ve = `${dur - 1.4}L -${le}, ${dur - 0.7}L 0`, B = T + 190;
  return {
    o: `${x} ${day}`,
    ty: `2L -${le}, ${T - 150}O ${ry}, ${T - 105}L ${ry}, ${T}F -${le}, ${T + 95}O ${ry * 0.44}, ${B}F -${le}, ${ve}`,
    tx: `${T - 150}O ${rx}, ${T - 105}L ${rx}, ${T}F 0, ${T + 95}O ${rx * 0.4}, ${B}F 0`,
    r: `${T - 150}O ${ng}, ${T - 105}L ${ng}, ${T}F 0, ${T + 95}O ${ng * 0.43}, ${B}F 0`,
    sy: `${T - 150}O .88, ${T - 105}L .88, ${T}F 1, ${T + 95}O .95, ${B}F 1`,
  };
};

const D = SET(14.75, 14), DUR = 880, T = 335;
const NEN = "M13.75 6.75H4.25C3.145 6.75 2.25 7.645 2.25 8.75V13.25C2.25 14.355 3.145 15.25 4.25 15.25H10.1119C10.2893 15.25 10.4806 15.2196 10.5975 15.0861C10.6235 15.0564 10.6384 15.0276 10.6303 15.0048C10.3986 14.3543 10.4769 13.6252 10.8574 13.0333L13.1074 9.53329C13.6757 8.64921 14.7726 8.28409 15.7463 8.62726C15.6829 7.57948 14.8138 6.75 13.75 6.75Z";
export default {
  y: "Tia sét rút lên ngả ra sau rồi đánh thẳng xuống một nhát mạnh, giật thêm một nhát nhẹ, thư mục giật nảy và hé nắp theo từng nhát",
  spec: spec(DUR, {
    set: danh(DUR, 14.75, 18, T),
    setn: danh(DUR, 14.75, 18, T, { rx: -0.4, ry: -1.25, ng: -4 }),
    than: { o: "2.25 16", r: `${T}L 0, ${T + 80}O -4.5, ${T + 190}G -.4, ${T + 260}O -2, ${T + 400}G .3, ${T + 490}G 0` },
    lung: { o: "9 9", up: "than", sy: `${T}L 1, ${T + 85}O 1.12, ${T + 190}G 1, ${T + 270}O 1.05, ${T + 420}G 1` },
    truoc: { o: "9 16", up: "than", sy: `${T}L 1, ${T + 85}O .95, ${T + 190}G 1, ${T + 270}O .98, ${T + 420}G 1` },
  }, { tron: true }),
  ve: ghep(thuMuc({ y: 8.367, x: 9.9218, nen: NEN, ho: hoSet(D) }), (c) => veSet(D, c)),
};
