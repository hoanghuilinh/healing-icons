import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./circle-open-arrow-down-left.mjs";
import { nhe } from "./dollar-value-down.mjs";
// Chồng xu là hình trụ bán kính 5, cao T, nhìn nghiêng 32 độ. Lật quanh trục ngang: mặt xu rộng 5 cao 5sin, hai mặt cách nhau T.cos; lật đủ 360 độ (hoặc 180) thì trùng hình nghỉ.
// Bề dày nét tính bằng mép ngoài (bán kính + 1) và mép trong (bán kính - 1) chứ không co nét, nên lúc nằm ngang, dựng đứng nét vẫn dày 2.
const E0 = Math.asin(2.6667 / 5) * 180 / Math.PI, T = 3.3333 / Math.cos(E0 * Math.PI / 180), RAD = Math.PI / 180, O = "12 12";
const elip = (rx, ry) => `M${12 - rx} 12A${rx} ${ry} 0 0 1 ${12 + rx} 12A${rx} ${ry} 0 0 1 ${12 - rx} 12Z`;
// Đường giữa nét của mũi tên trên (mũi tên dưới là ảnh qua tâm), để đo chỗ trống cho xu bay.
const DUONG = [[2.3333, 4.3333], [2.7, 6.33], ...Array.from({ length: 23 }, (_, i) => { const a = (202.3 + (i * 156.2) / 22) * RAD; return [12 + 9.6667 * Math.cos(a), 12 + 9.6667 * Math.sin(a)]; })];
/** lat: độ lật thêm (nghỉ 0, xong 360); bay: xu lún (dương là xuống); tung: 0 đến 1, phần độ cao được bay, tự giữ cách hai mũi tên ít nhất 0,7; cao: bay cao tối đa; quay: hai mũi tên quay quanh tâm (xong ở bội số 180); thu: mỗi mũi tên dời đầu vào tâm; mo: hai mũi tên dạt ra hai phía; cova: co giãn cả vòng mũi tên. */
export const doiXu = (dur, moc) => {
  const f = (k, n = 0) => (moc[k] ? doc(n ? "s" : "tx", moc[k], dur) : () => n), lat = f("lat"), bay = f("bay"), tung = f("tung"), thu = f("thu"), mo_ = f("mo"), cova = f("cova", 1), quay = f("quay"), op = yenDong(dur);
  const DAU = [0, 1, 2, dur - 3, dur - 2, dur]; // đổi hình nghỉ và hình động
  // Lúc xu đi qua thế nằm ngang thì mặt nhìn thấy đổi bên: thêm mốc ngay trước và sau để không có khung nào nửa vời.
  const mat = (t) => Math.sin((E0 + lat(t)) * RAD) >= 0, doi = Array.from({ length: dur }, (_, t) => t).filter((t) => mat(t) !== mat(t + 1)).flatMap((t) => [t, t + 1]);
  const dang = (t) => { const e = (E0 + lat(t)) * RAD; return { ry: 5 * Math.abs(Math.sin(e)), y: (T / 2) * Math.abs(Math.cos(e)) * (mat(t) === Math.cos(e) >= 0 ? -1 : 1) }; }; // y: mặt nhìn thấy so với tâm
  const doi1 = (t) => [0.7834 * thu(t) + 0.33 * mo_(t), 0.6215 * thu(t) - 0.94 * mo_(t)];
  // Độ cao lớn nhất lúc t mà mép xu còn cách đường giữa nét mũi tên 1,7 (nét dày 1 mỗi bên, hở 0,7).
  const tran = (t) => {
    const a = quay(t) * RAD, k = cova(t), [dx, dy] = doi1(t), { ry, y } = dang(t), h = Math.abs(y);
    const N = DUONG.flatMap(([p, q]) => { const x = (p + dx - 12) * k, z = (q + dy - 12) * k, X = x * Math.cos(a) - z * Math.sin(a), Y = x * Math.sin(a) + z * Math.cos(a); return [[X, Y], [-X, -Y]]; });
    const V = Array.from({ length: 13 }, (_, i) => { const g = (i * 15) * RAD; return [6 * Math.cos(g), -h - (ry + 1) * Math.sin(g)]; });
    let b = 0; while (b < moc.cao && !N.some(([X, Y]) => V.some(([u, v]) => Math.hypot(u - X, v - b - 0.1 - Y) < 1.85))) b += 0.1; return b;
  };
  const tho = Array.from({ length: Math.ceil(dur / 10) + 1 }, (_, i) => (tung(i * 10) > 0 ? tran(i * 10) : moc.cao)), cua = (m, g) => m.map((_, i) => g(m.slice(Math.max(0, i - 2), i + 3)));
  const em = cua(cua(tho, (x) => Math.min(...x)), (x) => x.reduce((p, q) => p + q) / x.length), cao = (t) => { const i = Math.min(em.length - 2, Math.floor(t / 10)); return em[i] + (em[i + 1] - em[i]) * (t / 10 - i); };
  const hinh = (t) => ({ ...dang(t), b: bay(t) - tung(t) * cao(t) });
  const p = (g, o = "12 12") => khung(dur, o, undefined, (t) => g(hinh(t)), [...DAU, ...doi]);
  const ho = (ry) => (ry < 1.5 ? 0 : ry - 1); // lòng xu khép hẳn khi gần nằm ngang, không để sợi hở mảnh
  const kin = (y) => Math.abs(y) < 1.35; // khe ở hông xu hẹp dưới 0,7 thì khép hẳn
  const hong_ = [`0L ${kin(dang(0).y) ? 0 : 1}`, ...Array.from({ length: dur - 1 }, (_, t) => t).filter((t) => kin(dang(t).y) !== kin(dang(t + 1).y)).flatMap((t) => [`${t}L ${kin(dang(t).y) ? 0 : 1}`, `${t + 1}L ${kin(dang(t + 1).y) ? 0 : 1}`])].join(", ").replace(/^0L 1, 0L 1, /, "0L 1, ");
  const gocTen = (i) => ({ o: O, up: "quay", ...khung(dur, O, "quay", (t) => { const [x, y] = doi1(t); return { tx: i ? -x : x, ty: i ? -y : y }; }) });
  return nhe(gon({
    yen: { o: O, op: op.yen },
    quay: { o: O, deu: 180, ...khung(dur, O, undefined, (t) => ({ r: quay(t), s: cova(t) })) },
    t1: { ...gocTen(0), deu: 180 }, t2: { ...gocTen(1), deu: 180 },
    m1: { ...p(({ ry, y, b }) => ({ ty: y + b, sy: (ry + 1) / 6 })), op: op.dong }, m2: { ...p(({ ry, y, b }) => ({ ty: -y + b, sy: (ry + 1) / 6 })), op: op.dong },
    hong: { ...p(({ y, b }) => ({ ty: b, sy: Math.max(0.02, Math.abs(y)) / 2 })), op: op.dong },
    l1: p(({ ry, y, b }) => ({ ty: y + b, sy: ho(ry) / 4 })), v1: p(({ ry, y, b }) => ({ ty: y + b, sy: (ry + 1) / 6 })),
    l2: { ...p(({ ry, y, b }) => ({ ty: -y + b, sy: Math.max(0.05, ry - 1) / 4 })), op: hong_ }, h2: { ...p(({ y, b }) => ({ ty: b, sy: Math.max(0.02, Math.abs(y)) / 2 })), op: hong_ },
    nen: { ...p(({ ry, y, b }) => ({ ty: y + b, sy: ry / 5 })), op: op.dong },
  }));
};
const M = elip(6, 6), HONG = "M6 10H18V14H6Z";
const khoiXu = (c = 1) => mang("hong", HONG, c, AN) + mang("m2", M, c, AN) + mang("m1", M, c, AN);
const long = den("l1", elip(4, 4)), trang = `<path data-part="v1" fill="#fff" d="${M}"/>`;
const xuNet = (c) => khoet(den("h2", "M8 10H16V14H8Z") + den("l2", elip(4, 4)) + trang + long, khoiXu(c), "x");
const MAT = "M12 13C14.7613 13 17 11.8067 17 10.3333 17 8.86 14.7613 7.6667 12 7.6667 9.2387 7.6667 7 8.86 7 10.3333 7 11.8067 9.2387 13 12 13Z", THANH = "M7 10.3333V13.6667C7 15.14 9.2387 16.3333 12 16.3333 14.7613 16.3333 17 15.14 17 13.6667V10.3333";
const nghi = (c) => net("yen", MAT, c) + net("yen", THANH, c);
const ten = net("t1", "m2.333 4.333.72 4a9.67 9.67 0 0 1 18.61 3.399") + net("t2", "m21.667 19.667-.72-4a9.67 9.67 0 0 1-18.61-3.4");
const tenD = net("t1", "M2.5067 4.4067 3.0507 8.3333H3.0533C4.4973 4.8133 7.9587 2.3333 12 2.3333 17.2488 2.3333 21.5207 6.5168 21.6631 11.7312") + net("t2", "M21.4933 19.5933 20.9493 15.6667H20.9467C19.5027 19.1867 16.04 21.6667 12 21.6667 6.7509 21.6667 2.4788 17.4827 2.3369 12.2677");
const T1 = "M21.6628 12.7318C21.1224 12.7318 20.6784 12.302 20.6628 11.759 20.5339 7.0344 16.7292 3.3333 12.0001 3.3333 8.4675 3.3333 5.3191 5.4447 3.9793 8.713 3.8087 9.1244 3.3894 9.3769 2.9481 9.3275 2.5066 9.2812 2.1486 8.9479 2.0691 8.5104L1.3491 4.5104C1.2515 3.9668 1.6122 3.4472 2.1564 3.349 2.7034 3.2559 3.2203 3.6132 3.3179 4.1563L3.5549 5.4753C5.5406 2.8965 8.6278 1.3335 12.0002 1.3335 17.8204 1.3335 22.504 5.8888 22.6629 11.7045 22.6772 12.2566 22.2424 12.7163 21.6903 12.7312 21.6812 12.7319 21.6719 12.7318 21.6628 12.7318Z";
const T2 = "M12.0001 22.6667C6.1798 22.6667 1.4962 18.1113 1.3373 12.2955 1.323 11.7434 1.7578 11.2839 2.3099 11.2689 2.8738 11.2448 3.3217 11.6888 3.3373 12.2409 3.4662 16.9656 7.2709 20.6667 12.0001 20.6667 15.5325 20.6667 18.6809 18.5552 20.0208 15.2869 20.1901 14.8761 20.6132 14.6269 21.052 14.6725 21.4935 14.7188 21.8516 15.0521 21.9311 15.4896L22.6509 19.4896C22.7485 20.0332 22.3879 20.5528 21.8436 20.6511 21.3007 20.7468 20.7797 20.3873 20.6821 19.8437L20.4452 18.5247C18.4595 21.1035 15.3724 22.6667 12.0001 22.6667Z";
const XUT = "M12.0002 6.6667C8.5802 6.6667 6.0002 8.2427 6.0002 10.3333V13.6667C6.0002 15.7573 8.5802 17.3333 12.0002 17.3333 15.4201 17.3333 18.0001 15.7573 18.0001 13.6667V10.3333C18.0001 8.2427 15.4201 6.6667 12.0002 6.6667ZM12.0002 8.6667C14.4055 8.6667 16.0001 9.6693 16.0001 10.3333 16.0001 10.9973 14.4055 12 12.0002 12 9.5948 12 8.0002 10.9973 8.0002 10.3333 8.0002 9.6693 9.5948 8.6667 12.0002 8.6667Z";
const DUR = 920;
export default {
  y: "Hai mũi tên lùi lại lấy đà rồi quét nửa vòng đổi chỗ cho nhau, chồng xu lún xuống rồi bị hất tung, lộn nhào trọn một vòng trên không (ngửa tròn mặt, nằm ngang, lại ngửa), rơi xuống lún nhẹ cho mũi tên thắng lại",
  spec: spec(DUR, doiXu(DUR, {
    quay: "180S 16, 205L 16, 560S -188, 740G -178.8, 860G -180", thu: "180S .9, 590L .9, 840G .1, 919L .1, 920L 0", cova: "0L 1, 180S .945, 590L .945, 840G 1",
    lat: "180S -9, 235L -9, 570S 372, 730G 357.5, 850G 360", cao: 2.5,
    bay: "180S .65, 230L .65, 330O 0, 480L 0, 575F .4, 710G -.15, 830G 0", tung: "235L 0, 375O 1, 400L 1, 555F 0",
  }), { tron: true }),
  ve: {
    outline: ten + nghi(2) + xuNet(2),
    "outline-duo": mo(0.3, mang("yen", MAT, 2), mang("nen", elip(5, 5), 2, AN)) + tenD + nghi(1) + xuNet(1),
    fill: mang("t1", T1) + mang("t2", T2) + mang("yen", XUT, 2) + khoet(long, khoiXu(2), "x"),
    "fill-duo": mo(0.4, mang("t1", T1, 2), mang("t2", T2, 2)) + mo(0.4, mang("yen", "M17 9.3333H7C6.448 9.3333 6 9.7813 6 10.3333V13.6667C6 15.7573 8.58 17.3333 12 17.3333 15.42 17.3333 18 15.7573 18 13.6667V10.3333C18 9.7813 17.552 9.3333 17 9.3333Z", 2), khoiXu(2)) + mang("yen", "M12 14C15.3133 14 18 12.3587 18 10.3333 18 8.308 15.3133 6.6667 12 6.6667 8.6867 6.6667 6 8.308 6 10.3333 6 12.3587 8.6867 14 12 14Z") + mang("m1", M, 1, AN),
  },
};
