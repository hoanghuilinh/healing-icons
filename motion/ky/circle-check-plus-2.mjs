import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { vongHe } from "./circle-arrow-in.mjs";
import { gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { netDen } from "./file.mjs";
import { k60 } from "./repeat-2.mjs";
import { doc } from "../ky-td/_td.mjs";
const TICH = "M8.3333 10.2307L12.0253 14.3333L20.3333 3.6667", CONG = "M19.6667 23V16.3333M23 19.6667H16.3333";
const MAU = "M20.3244 12.3881C20.3304 12.2595 20.3333 12.1301 20.3333 12C20.3333 11.4456 20.2783 10.9043 20.1743 10.3804", CUNG = "M14.8633 4.1799C13.9705 3.8504 13.0073 3.6667 12 3.6667C7.3973 3.6667 3.6667 7.3973 3.6667 12C3.6667 16.6027 7.3973 20.3333 12 20.3333C12.1304 20.3333 12.2603 20.3303 12.3895 20.3244";
const GOC = ["M13.3333 19.6667c0-1.6547 1.3467-3 3-3h.3333v-.3333c0-1.6547 1.3467-3 3-3 .548 0 1.0547.1587 1.496.416.108-.5667.1707-1.1507.1707-1.7493 0-2.096-.7027-4.0253-1.8733-5.584l-6.6453 8.532c-.1827.2333-.4587.3747-.7533.3853-.012 0-.024 0-.0347 0-.2827 0-.5533-.12-.744-.3307l-3.6933-4.1027c-.3693-.4107-.336-1.0427.0747-1.4133s1.0413-.3373 1.4133.0747l2.8933 3.216L18.0787 4.9333c-1.6347-1.4093-3.7573-2.2667-6.0787-2.2667-5.1453 0-9.3333 4.1867-9.3333 9.3333s4.188 9.3333 9.3333 9.3333c.5987 0 1.1813-.0613 1.7493-.1693-.2573-.4427-.416-.9493-.416-1.4973Z", "m19.46 6.416 1.6627-2.1347c.34-.436.2613-1.064-.1747-1.404-.436-.34-1.0653-.2613-1.404.1747l-1.4653 1.8813c.5133.4413.9747.94 1.3813 1.4813Z"];
const RAD = Math.PI / 180, R = 8.3333, dia = (r) => `M${+(12 - r).toFixed(4)} 12a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, D8 = dia(R), D9 = dia(9.3333);
const V = vongHe({ tam: [12, 12], r: R, h: -40.54, he: [29.35], huong: 0 });
// Khoảng cách từ điểm ở góc g trên vòng tới tim nét dấu cộng đang dạt x, y so với vòng.
const cach = (g, x, y) => { const a = 12 + R * Math.cos(g * RAD) - 19.6667 - x, b = 12 + R * Math.sin(g * RAD) - 19.6667 - y, k = (u, v) => Math.hypot(Math.max(0, Math.abs(u) - 3.3333), v); return Math.min(k(a, b), k(b, a)); };
const THU = 0.12, XA = 3.985, DAU = -11.2, MEP = 2.67, LUNG = 87.3;
/** Vòng bị dấu cộng khoét: hai đầu nét quanh dấu cộng (mẩu cung giữa tích và cộng, đầu dưới của cung dài) tự tính theo chỗ đứng của dấu cộng, luôn hở 2.
 * tich: góc dấu tích quanh khuỷu; cong: kênh dấu cộng; vx, vy: vòng (kèm tích) dạt; doc, ngang: vòng bẹp; theo: miệng trên khép theo đuôi tích bao nhiêu phần. Mốc theo số khung 60 Hz. */
export const dapTay = (dur, { tich, cong, vx, vy = "1L 0", doc: dd = "1L 0", ngang = "1L 0", theo = 0.7 }) => {
  const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k === "o" ? m : k60(m)])), c = K(cong), v = K({ vx, vy, dd, ngang, tich });
  const X = doc("tx", c.tx ?? "1L 0", dur), Y = doc("ty", c.ty, dur), A = doc("tx", v.vx, dur), B = doc("ty", v.vy, dur), T = doc("r", v.tich, dur), lech = (t) => [X(t) - A(t), Y(t) - B(t)];
  const nut = nutCua(c.ty, v.vy, v.tich), nho = new Map();
  // Dò từ phía xa dấu cộng vào: gặp chỗ cách XA thì dừng.
  const mep = (t, g, den, b) => { const k = `${t}|${g}`; if (!nho.has(k)) { const [x, y] = lech(t); let u = g; while ((den - u) * b > 0 && cach(u + b * 0.05, x, y) >= XA) u += b * 0.05; nho.set(k, u); } return nho.get(k); };
  const duoi = (t) => mep(t, 130, 20, -1), mau = (t) => mep(t, DAU, MEP, 1), an = (t) => { const [x, y] = lech(t), d = cach(DAU, x, y); return Math.min(1, Math.max(0.35, (d - 3) / (XA - 3))); };
  const he = gonMoc((t) => Math.min(LUNG, duoi(t)) + 11.19, dur, 0.25, nut, 99, 2), he2 = gonMoc((t) => -T(t) * theo, dur, 0.2, nut, 99, 2);
  const L = { h: 0, dat: v.vx, doc: v.ngang, ngang: v.dd }, di = V.di(dur, { he, he2, ...L });
  const vong = { tx: v.vx, ty: v.vy };
  for (const k of ["v1", "v2", "vg"]) di[k] = { ...di[k], ty: v.vy };
  for (const k of ["v1", "v2"]) di[k].d = di[k].d.replace(/^0L [^,]*, (?=0L )/, "");
  const op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, s = gonMoc(an, dur, 0.02, nut, 1, 3), d = gonMoc((t) => Math.max(0, (MEP - mau(t)) / (MEP - DAU)) / 1.01, dur, 0.02, nut, 0, 3);
  // Mẩu cung co thành hạt rồi tắt khi cộng tới sát, hiện lại khi cộng đã rơi qua.
  const T4 = Array.from({ length: dur * 2 }, (_, i) => i / 2).filter((t) => an(t) <= 0.35), tat = T4.length ? { op: `0L 1, ${T4[0]}L 1, ${T4[0] + 1}L 0, ${T4.at(-1) - 1}L 0, ${T4.at(-1)}L 1` } : {};
  return spec(dur, {
    ...di, v1: { ...di.v1, op }, v2: { ...di.v2, op }, tich: { o: "12.0253 14.3333", ...vong, r: v.tich }, cong: { o: "19.6667 24", ...c }, ho: { o: "19.6667 19.6667", tx: c.tx, ty: c.ty, s: gonMoc((t) => 1 - THU * Math.min(1, Math.max(0, -(Y(t) - B(t)) / 3.5)), dur, 0.01, nut, 99, 3) }, no: { o: "19.6667 19.6667", tx: c.tx, ty: c.ty, s: gonMoc((t) => 1 + 0.816 * Math.min(1, Math.max(0, (XA + 2.2 - cach(DAU, ...lech(t))) / 4.5)), dur, 0.013, nut, 99, 3) }, mau: { o: "20.1743 10.3804", ...vong, ...tat, ...(s ? { s } : {}), ...(d ? { d } : {}) },
    vm: { o: "12 12", op: `0L 0, 1L 0, 2L 1, ${dur - 3}L 1, ${dur - 2}L 0` }, yen: { o: "12 12", op: `0L 1, 2L 1, 3L 0, ${dur - 5}L 0, ${dur - 4}L 1` },
  }, { tron: true });
};
const MAUN = "M20.1743 10.3804C20.2783 10.9043 20.3333 11.4456 20.3333 12C20.3333 12.1301 20.3304 12.2595 20.3244 12.3881";
const che = (id, trong, hinh) => `<mask id="ID${id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${trong}</mask><g data-lop="" mask="url(#ID${id})">${hinh}</g>`;
// Miếng khoét quanh cộng: lúc nghỉ đúng bằng hình gốc (hình thoi nấp bên trong), cộng lên cao thì hình thoi nở ra lấp nách cộng cho khỏi sót mảnh vụn cạnh dấu tích.
const HO = netDen("cong", CONG, 6) + '<path data-part="no" fill="#000" stroke="#000" stroke-width="3.4656" stroke-linejoin="round" d="M19.6667 16.5760L22.7574 19.6667L19.6667 22.7574L16.5760 19.6667Z"/>', TAM = mang("vm", "M-8-8h40v40h-40z", 1, AN), trang = (s) => s.replaceAll("#000", "#fff");
const vien = net("yen", CUNG) + V.net(1) + net("mau", MAUN);
// Miếng khoét quanh cộng ở Fill, Fill Duo: lúc nghỉ bằng hình gốc (hở 2), cộng lên vỗ thì co lại còn hở hơn 1, để đĩa còn nguyên quanh dấu tích.
const HOH = HO.replaceAll('data-part="cong"', 'data-part="ho"').replaceAll('data-part="no"', 'data-part="ho"');
export const VE = {
  outline: vien + net("tich", TICH) + net("cong", CONG, 2),
  "outline-duo": khoet(HO, mang("vg", D8, 2, 'opacity=".3"'), "n") + vien + net("tich", TICH) + net("cong", CONG),
  // Bản tô: đĩa khoét tích và khoét quanh cộng; đuôi tích đen ở ngoài đĩa và ở trong vùng khoét của cộng.
  fill: mang("yen", GOC[0]) + mang("yen", GOC[1]) + che("a", `<path data-part="vn" fill="#fff" d="${D9}"/>` + netDen("tich", TICH) + HOH, TAM)
    + che("b", trang(netDen("tich", TICH)) + `<path data-part="vn" fill="#000" d="${D9}"/>`, TAM) + net("cong", CONG, 2),
  "fill-duo": khoet(HOH, mang("vn", D9, 2, 'opacity=".4"'), "d") + net("tich", TICH) + net("cong", CONG),
};
const them = (s) => (s.parts.vn = s.parts.vg, s);
export const dap = (...k) => them(dapTay(...k));
export default {
  y: "Đập tay: dấu cộng nhún xuống rồi nhảy vọt dọc mép vòng lên đón, đuôi tích ngả ra lấy đà rồi vỗ xuống, hai bên chạm nhau cái bốp, cộng rơi về chỗ, vòng bị dội lùi sang trái",
  spec: dap(900, {
    tich: "9S -8, 12L -8, 21S 16, 22L 16, 33S -7, 43S 2.5, 52S 0",
    cong: { ty: "9S -.15, 10L -.15, 21O -4.8, 22L -4.8, 31F -.15, 48L -.15, 53S 0", tx: "9S -.15, 48L -.15, 53S 0", sy: "8S .84, 10L .84, 15O 1.06, 21S 1, 30L 1, 34O .88, 41S 1.03, 48S 1" },
    vx: "12L 0, 21S -.25, 28O -1.15, 31L -1.15, 43S .25, 52S 0",
  }),
  ve: VE,
};
