import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { netDen, khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dùng chung: cuốn phim lật (export, export-2, file-export, find-replace) =====
// Vật mềm đổi dáng thì vẽ sẵn từng dáng bằng một đường liền, mỗi khung hình hiện đúng một dáng: không có chỗ ghép nên viền không gợn, nét luôn dày 2.
// Dời, xoay vẫn là mốc liên tục ở bộ phận mẹ (`up`). f(t) trả mảng số của dáng, buoc là nấc làm tròn từng số: dáng trùng nhau dùng chung một hình, nấc 0,1 mắt không thấy.
// DÙNG  const P = phim(DUR, "h", f, [0.1, 0.1], "me"); spec(DUR, { ...P.bp, me: {...} }); ve: vePhim(P, (so, them, part) => net(part, duong(so), 1, them))
// Lúc đổi dáng có 2 ms cả hai dáng cùng hiện (track ở _dung.mjs): mốc đổi chọn sao cho màn 60, 120, 144 Hz không có khung nào rơi vào đó, kẻo thấy hai dáng chồng nhau.
const HZ = [60, 120, 144], ho = (b, hz) => hz.every((z) => { const g = 1000 / z; return Math.ceil((b - 0.6) / g) * g > b + 2.6; });
// hz: các màn cần né; không tìm được mốc thì chỉ né 60, 120, 144 Hz.
const mocDoi = (giua, hz) => { for (const m of [hz, HZ]) for (let i = 0; i < 9; i++) for (const b of [Math.round(giua) - 1 - i, Math.round(giua) - 1 + i]) if (ho(b, m)) return b; throw Error(`không có mốc đổi dáng quanh ${giua} ms`); };
export const phim = (dur, ten, f, buoc, up, hz = HZ) => {
  const n = Math.round(dur * 0.06), h = dur / n / 2, D = new Map(), chot = (t) => f(t).map((v, i) => +(Math.round(v / buoc[i]) * buoc[i]).toFixed(3) + 0);
  const nghi = JSON.stringify(chot(0)); D.set(nghi, []);
  for (let k = 0; k <= n; k++) { const q = k === n ? nghi : JSON.stringify(chot((dur * k) / n)), a = k ? mocDoi((dur * k) / n - h, hz) : 0, b = k < n ? mocDoi((dur * k) / n + h, hz) : dur; if (!D.has(q)) D.set(q, []); const m = D.get(q); if (m.length && m.at(-1)[1] === a) m.at(-1)[1] = b; else m.push([a, b]); }
  const bp = {}, hinh = [...D].map(([q, m], i) => {
    const moc = []; for (const [a, b] of m) { moc.push(...(a ? [[a, 0], [a + 1, 1]] : [[0, 1]])); if (b < dur) moc.push([b, 1], [b + 1, 0]); }
    if (moc[0][0]) moc.unshift([0, 0]);
    bp[ten + i] = { o: "12 12", ...(up ? { up } : {}), ...(D.size > 1 ? { op: moc.map(([t, v]) => `${t}L ${v}`).join(", ") } : {}) };
    return [ten + i, JSON.parse(q)];
  });
  return { bp, hinh };
};
/** Bản tô cần hình nghỉ vẽ riêng (khối gốc): `y` chỉ hiện lúc nghỉ, dáng nghỉ của cuốn phim đổi tên thêm đuôi f và chỉ hiện khi đang chạy. */
export const nghiRieng = (P, dur, y = "y") => { const [n] = P.hinh[0], b = P.bp[n]; return { [y]: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, [n + "f"]: { ...b, op: `${b.op.replace("0L 1", "0L 0, 1L 1")}, ${dur - 3}L 1, ${dur - 2}L 0` } }; };
export const vePhim = (P, ve) => P.hinh.map(([part, so], i) => ve(so, i ? AN : "", part)).join("");
/** Mảng tô cộng viền dày 2 cùng màu: dáng đặc nở ra 1 đơn vị quanh đường giữa nét. c: 1, 2 hoặc "#000". */
export const dac = (part, d, c = 1, them = "") => { const m = c === 2 ? "var(--hi-c2,currentColor)" : c === 1 ? "currentColor" : c; return `<path ${c === 2 ? 'data-color="color-2" ' : ""}data-part="${part}" ${c === 2 ? `style="fill:${m};stroke:${m}"` : `fill="${m}" stroke="${m}"`} stroke-width="2" stroke-linejoin="round" d="${d}" ${them}/>`; };
// ===== export: hộp mềm hở miệng trên =====
const X1 = 4.3333, Y1 = 9.6667, Y2 = 21.6667, R = 2.6667, K = 1.4733, T = { chop: [12, 1.6667], canh: [[16, 5.6667], [8, 5.6667]], duoi: [12, 16] }, s = (n) => +n.toFixed(2);
/** bop: eo hộp thóp vào (âm là phình ra); ngam: 0 miệng như lúc nghỉ, 1 hai môi mím kín. kin: đường khép kín cho mảng tô, tren: mép trên nhích lên. */
const hop = ([bop, ngam], kin = false, tren = 0) => {
  const e = bop < 0, a = X1 + (e ? 0.9 : 0.55) * bop, w = X1 + (e ? 0.95 : 1.25) * bop, b = X1 + (e ? 0.9 : 0.3) * bop, y = Y1 - 0.45 * bop - tren, yA = y + R, yB = Y2 - R, m = (yA + yB) / 2, h = (m - yA) / 2, hE = (m - yA) * 0.65, mo0 = a + 4 - 0.3 * Math.max(0, bop), moi = kin ? 12 : mo0 + (11.7 - mo0) * ngam; // eo bóp thì hai môi né ra cho đuôi mũi tên qua
  const ben = (g, xuong) => { const P = [[a + R, y], [a + R - K, y], [a, yA - K], [a, yA], [a, yA + h], [w, m - hE], [w, m], [w, m + hE], [b, yB - h], [b, yB], [b, yB + K], [b + R - K, Y2], [b + R, Y2]].map(([x, q]) => `${s(g(x))} ${s(q)}`), Q = xuong ? P : P.reverse(); return Q[0] + Q.slice(1).map((p, i) => (bop || i < 3 || i > 8 ? (i % 3 ? " " : "C") + p : i === 8 ? `V${p.split(" ")[1]}` : "")).join(""); };
  return `M${s(24 - moi)} ${s(y)}L${ben((x) => 24 - x, true)}L${ben((x) => x, false)}${kin ? "Z" : `L${s(moi)} ${s(y)}`}`;
};
/** moc: bop, ngam, nhay (cả hộp lún xuống); ten: mốc mũi tên. */
export const loNuong = (dur, moc, ten) => {
  const f = ["bop", "ngam"].map((k) => doc("tx", moc[k], dur)), P = phim(dur, "h", (t) => f.map((g) => g(t)), [0.15, 0.2], "hop");
  // Hộp khép kín không phụ thuộc miệng ngậm hay há nên có cuốn phim riêng, ít dáng hơn.
  const PK = phim(dur, "k", (t) => [f[0](t)], [0.15], "hop"), H = (c) => vePhim(PK, ([b], them, part) => dac(part, hop([b, 0], true), c, them));
  // Bản Fill: phần mũi tên nằm trong hộp là lỗ khoét, phần trên mép hộp là màu 2; cánh tên không bao giờ xuống dưới mép nên ranh giới là một đường ngang đi theo mép.
  const nen = vePhim(PK, ([b], them, part) => mang(part, hop([b, 0], true, 0.3333), 2, them)), vien = vePhim(P, (q, them, part) => net(part, hop(q), 1, them)), denN = (p, d, a) => netDen(p, d, 2, a);
  return {
    spec: spec(dur, { ...P.bp, ...PK.bp, hop: { o: "12 21.6667", ty: moc.nhay }, ...nhe({ ...tenKeo(dur, T, ten), mep: khung(dur, "12 12", "hop", (t) => ({ ty: -0.45 * f[0](t) })) }) }, { tron: true }),
    ve: { outline: vien + veTen(T, 2), "outline-duo": mo(0.3, nen) + vien + veTen(T, 1), fill: khoet(veTen(T, 1, denN), H(1), "f") + khoet(den("mep", "M-40 8.6667H64V64H-40Z"), veTen(T, 2), "g"), "fill-duo": mo(0.4, H(2)) + veTen(T, 1) },
  };
};
export default {
  y: "Mũi tên ấn xuống lòng hộp như lát bánh mì vào lò, hộp thóp eo bóp một cái, mũi tên bật vọt cả đuôi ra khỏi miệng, hai mép hộp ngậm kín lại sau lưng nó, hộp phình ra lún xuống rồi hé miệng đón đuôi mũi tên về",
  ...loNuong(900, {
    bop: "160S -.75, 215L -.75, 330S 1.65, 365L 1.65, 480S -.75, 640S .1, 780G 0", ngam: "352L 0, 415S 1, 520L 1, 610S 0", nhay: "160S .5, 215L .5, 320S 0, 400O .85, 520L .8, 680S -.25, 810G 0",
  }, {
    mui: "160S -2.2, 200L -2.2, 320S .38, 540L .38, 690S -.5, 820G 0", duoi: "160S -2.6, 210L -2.6, 360F 8.3, 400O 8.9, 520L 8.7, 700S -.6, 830G 0", cup: "205L 0, 270S 4, 380O -5, 520L -4, 660G 0",
  }),
};
