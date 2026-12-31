import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Vỏ thư mục cho folder-bolt, folder-alert, folder-ban: hình lấy đúng folder-check, chỉ khác chỗ nét dừng lại quanh dấu.
const TRUOCT = "M5.6667 8h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667v6A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667v-6A3.6667 3.6667 0 0 1 5.6667 8", TRUOCD = "M2 8.6667h20v9A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667z";
const LUNGT = "M21 13.1253a1 1 0 0 1-1-1V8.3333C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152a1 1 0 0 1-.78-.3747l-.804-1.0027a1.6533 1.6533 0 0 0-1.3-.6227H5.6667C4.748 4.6667 4 5.4147 4 6.3333v5.3333a1 1 0 0 1-2 0v-5.3333A3.6707 3.6707 0 0 1 5.6667 2.6667h2.6013c1.1173 0 2.16.5 2.86 1.372l.504.628h6.7013a3.6707 3.6707 0 0 1 3.6667 3.6667v3.792a1 1 0 0 1-1 1";
const LUNGD = "M5.6667 2.6667A3.6667 3.6667 0 0 0 2 6.3333V8.6667h.1067v4h19.7867v-4h.1067v-.3333a3.6667 3.6667 0 0 0-3.6667-3.6667H11.632l-.504-.6293A3.6667 3.6667 0 0 0 8.268 2.6667z";
/** Thư mục ở bốn style, chưa có dấu. y: cạnh phải dừng ở đâu, x: cạnh đáy dừng ở đâu, nen: nền nhạt của hình gốc outline-duo, ho: khoảng hở quanh dấu (chuỗi hình đen). Bộ phận: than, lung, truoc. */
export const thuMuc = ({ y, x, nen, ho }) => {
  const lung = net("lung", `M3 11.6667v-5.3333a2.6667 2.6667 0 0 1 2.6667-2.6667h2.6013a2.6667 2.6667 0 0 1 2.08.9973l.804 1.0027h7.1813a2.6667 2.6667 0 0 1 2.6667 2.6667V${y}`), truoc = net("truoc", `M${(18.3333 + Math.sqrt(7.1111 - (11.6667 - y) ** 2)).toFixed(3)} ${y}A2.6667 2.6667 0 0 0 18.3333 9h-12.6667a2.6667 2.6667 0 0 0-2.6667 2.6667v6a2.6667 2.6667 0 0 0 2.6667 2.6667H${x}`);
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
export const SET = (x, y, cao = 4.3333) => `M${x + 0.8893} ${y + 0.3333}H${x - 2.6667}L${x + 0.3333} ${y - cao}L${x - 0.8893} ${y - 0.3333}H${x + 2.6667}L${x - 0.3333} ${y + cao}Z`;
export const veSet = (d, c) => mang("set", d, c) + net("set", d, c);
/** Khoảng hở 1,5 quanh tia sét: phần đi theo tia sét, phần đứng yên theo thân (nhỏ hơn 0,15 để hai mép không chồng khít), và phần setn đi nửa đường (danh với rx, ry chia đôi) nối hai phần kia cho mép không gãy bậc. */
export const hoSet = (d, than = "truoc") => [["set", 6], ["setn", 5.8], [than, 5.6]].map(([p, w]) => den(p, d, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`)).join("");
/** Tia sét rút lên, ngả ra sau, rồi đánh thẳng xuống lúc T, giật thêm một nhát nhẹ lúc T + 190. day: chân tia sét; rx, ry: rút đi bao xa; ng: góc ngả; le: lùi khỏi mép khung trong lúc động. */
export const danh = (dur, x, day, T, { rx = -1.0667, ry = -3.3333, ng = -7, le = 0.16 } = {}) => {
  const ve = `${dur - 1.4}L -${le}, ${dur - 0.7}L 0`, B = T + 190;
  return {
    o: `${x} ${day}`,
    ty: `2L -${le}, ${T - 150}O ${ry}, ${T - 105}L ${ry}, ${T}F -${le}, ${T + 95}O ${ry * 0.44}, ${B}F -${le}, ${ve}`,
    tx: `${T - 150}O ${rx}, ${T - 105}L ${rx}, ${T}F 0, ${T + 95}O ${rx * 0.4}, ${B}F 0`,
    r: `${T - 150}O ${ng}, ${T - 105}L ${ng}, ${T}F 0, ${T + 95}O ${ng * 0.43}, ${B}F 0`,
    sy: `${T - 150}O .88, ${T - 105}L .88, ${T}F 1, ${T + 95}O .95, ${B}F 1`,
  };
};

const D = SET(19.6667, 18.6667), DUR = 880, T = 335;
const NEN = "M18.3333 9H5.6667C4.1933 9 3 10.1933 3 11.6667V17.6667C3 19.14 4.1933 20.3333 5.6667 20.3333H13.4825C13.7191 20.3333 13.9741 20.2928 14.13 20.1148C14.1647 20.0752 14.1845 20.0368 14.1737 20.0064C13.8648 19.1391 13.9692 18.1669 14.4765 17.3777L17.4765 12.7111C18.2343 11.5323 19.6968 11.0455 20.9951 11.503C20.9105 10.106 19.7517 9 18.3333 9Z";
export default {
  y: "Tia sét rút lên ngả ra sau rồi đánh thẳng xuống một nhát mạnh, giật thêm một nhát nhẹ, thư mục giật nảy và hé nắp theo từng nhát",
  spec: spec(DUR, {
    set: danh(DUR, 19.6667, 24, T),
    setn: danh(DUR, 19.6667, 24, T, { rx: -0.5333, ry: -1.6667, ng: -4 }),
    than: { o: "3 21.3333", r: `${T}L 0, ${T + 80}O -4.5, ${T + 190}G -.4, ${T + 260}O -2, ${T + 400}G .3, ${T + 490}G 0` },
    lung: { o: "12 12", up: "than", sy: `${T}L 1, ${T + 85}O 1.12, ${T + 190}G 1, ${T + 270}O 1.05, ${T + 420}G 1` },
    truoc: { o: "12 21.3333", up: "than", sy: `${T}L 1, ${T + 85}O .95, ${T + 190}G 1, ${T + 270}O .98, ${T + 420}G 1` },
  }, { tron: true }),
  ve: ghep(thuMuc({ y: 11.156, x: 13.2291, nen: NEN, ho: hoSet(D) }), (c) => veSet(D, c)),
};
