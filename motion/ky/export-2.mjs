import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { phim, vePhim, nghiRieng } from "./export.mjs";
const T = { chop: [12, 2.3333], canh: [[16.3333, 6.6667], [7.6667, 6.6667]], duoi: [12, 11] }, s = (n) => +n.toFixed(3);
/** Bệ phóng: bep dương là bẹp xuống và bè ngang, đáy giữ nguyên; no: nở ra quanh đường giữa nét (mảng tô). */
const be = ([bep], no = 0) => { const y = 15 + 1.3 * bep - no, z = 21.6667 + no, r = (z - y) / 2, a = 3 - 0.6 * bep - no + r, b = 24 - a; return `M${s(a)} ${s(y)}H${s(b)}A${s(r)} ${s(r)} 0 0 1 ${s(b)} ${s(z)}H${s(a)}A${s(r)} ${s(r)} 0 0 1 ${s(a)} ${s(y)}Z`; };
const KHOI = "m17.6667 14H6.3333c-2.3893 0-4.3333 1.944-4.3333 4.3333s1.944 4.3333 4.3333 4.3333h11.3333c2.3893 0 4.3333-1.944 4.3333-4.3333s-1.944-4.3333-4.3333-4.3333Zm-11 5.6667c-.7364 0-1.3333-.5971-1.3333-1.3333s.5969-1.3333 1.3333-1.3333 1.3333.5971 1.3333 1.3333-.5969 1.3333-1.3333 1.3333Zm4 0c-.7364 0-1.3333-.5971-1.3333-1.3333s.5969-1.3333 1.3333-1.3333 1.3333.5971 1.3333 1.3333-.5969 1.3333-1.3333 1.3333Z";
const dia = (x, r) => `M${s(x - r)} 18.3333a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
/** moc: bep, lun (cả bệ xuống), lac (độ), d1, d2 (cỡ hai đèn); ten: mốc mũi tên. */
export const bePhong = (dur, moc, ten) => {
  const B = doc("tx", moc.bep, dur), P = phim(dur, "b", (t) => [B(t)], [0.12], "be"), H = (c) => vePhim(P, (q, them, part) => mang(part, be(q, 1), c, them));
  const theo = (h, n = 0) => moc.bep.split(",").map((m) => { const [t, v] = m.trim().split(" "); return `${t} ${s(n + h * v)}`; }).join(", ");
  // Đèn nằm giữa bề dày bệ nên xuống theo khi bệ bẹp, và giữ nguyên khoảng cách tới đầu bệ khi bệ bè ra, co vào.
  const den_ = (x, d) => ({ o: `${x} 18.3333`, up: "be", s: d, tx: theo(-0.6), ty: theo(0.65) });
  // Nền nhạt của Outline Duo nằm dưới nét dày 2 nên chỉ cần một hình co giãn, sai lệch góc bo bị nét che.
  const hai = (k, ve) => ve("d1" + k, dia(k ? 6.6667 : 6.3333, k ? 1.3333 : 1)) + ve("d2" + k, dia(k ? 10.6667 : 9.6667, k ? 1.3333 : 1)), vien = vePhim(P, (q, them, part) => net(part, be(q), 1, them));
  return {
    // Bản Fill lúc nghỉ là khối gốc có lỗ sẵn (y), dáng nghỉ của cuốn phim (b0f) chỉ hiện khi đang chạy.
    spec: spec(dur, { ...P.bp, ...nghiRieng(P, dur), be: { o: "12 21.6667", ty: moc.lun, ...(moc.lac ? { r: moc.lac } : {}) }, nen: { o: "12 21.6667", up: "be", sx: theo(0.6 / 9, 1), sy: theo(-1.3 / 6.6667, 1) }, d1: den_(6.3333, moc.d1), d2: den_(9.6667, moc.d2), d1f: den_(6.6667, moc.f1 ?? moc.d1), d2f: den_(10.6667, moc.f2 ?? moc.d2), ...nhe(tenKeo(dur, T, ten)) }, { tron: true }),
    ve: {
      outline: vien + hai("", (p, d) => mang(p, d, 2)) + veTen(T, 2),
      "outline-duo": mo(0.3, mang("nen", be([0]), 2)) + vien + hai("", (p, d) => mang(p, d)) + veTen(T, 1),
      fill: mang("y", KHOI) + khoet(hai("f", (p, d) => den(p, d)), vePhim(P, (q, them, part) => mang(them ? part : "b0f", be(q, 1), 1, AN)), "f") + veTen(T, 2),
      "fill-duo": mo(0.4, H(2)) + hai("f", (p, d) => mang(p, d)) + veTen(T, 1),
    },
  };
};
export default {
  y: "Đếm ngược trên bệ phóng: mũi tên hạ xuống nén chạm mặt bệ, đèn thứ nhất loé, đèn thứ hai loé, mũi tên phóng vút lên, bệ bị đạp bẹp lún xuống rồi nảy trở lại, cả hai đèn cùng bừng sáng",
  ...bePhong(900, {
    bep: "170S .45, 222L .45, 320S 1.4, 350L 1.4, 480S -.55, 630S .2, 760G 0", lun: "170S .2, 222L .2, 320S .9, 350L .9, 480S -.4, 630S .15, 760G 0",
    d1: "70S 1.55, 130L 1.55, 165S .9, 235L .9, 300S 1, 360L 1, 480S 1.4, 560L 1.4, 720G 1", d2: "100S .9, 130L .9, 160S 1.55, 212L 1.55, 275S 1, 360L 1, 480S 1.4, 560L 1.4, 720G 1",
    f1: "70S 1.45, 130L 1.45, 165S .9, 235L .9, 300S 1, 360L 1, 480S 1.3, 560L 1.3, 720G 1", f2: "100S .9, 130L .9, 160S 1.45, 212L 1.45, 275S 1, 360L 1, 480S 1.3, 560L 1.3, 720G 1",
  }, {
    mui: "170S -2.9, 213L -2.9, 325S .7, 385O 1.15, 520L 1.15, 680S -.4, 810G 0", duoi: "170S -2.5, 223L -2.5, 345S 1.6, 415O 3, 520L 2.8, 690S -.4, 820G 0", cup: "213L 0, 290S 10, 395O -5, 520L -4, 680G 0",
  }),
};
