import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { dangNe } from "./merge.mjs";
import { doc } from "../ky-td/_td.mjs";
import { netDen } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { veTenKhung } from "./square-arrow-up.mjs";
// ===== Khung là ống nước: ngụm nước làm phồng lần lượt vách phải, nóc, vách trái, đáy, tới khúc cuộn góc dưới phải thì phụt mũi tên đi =====
// Bản nét: mỗi cạnh vài nấc phồng vẽ sẵn (nét luôn dày 2), góc và khúc cuộn đứng yên. Mảng tô: mỗi cạnh một bướu đặc co giãn theo phương vuông góc với cạnh, không phải đổi dáng nên nhẹ.
const s = (n) => `${+n.toFixed(2) + 0}`, TEN = ["phai", "noc", "trai", "day"];
const T = { chop: [9, 9], canh: [[15, 9], [9, 15]], duoi: [16.9187, 16.9187] }, TD = { ...T, duoi: [17.6667, 17.6667] };
// Mỗi cạnh: điểm đầu, hướng đi, hướng phồng ra, quãng dài của nét (vách phải và đáy ngắn hơn vì ống hở ở góc dưới phải).
const CANH = [[[20.3333, 15], [0, -1], [1, 0], 8.6667], [[17.6667, 3.6667], [-1, 0], [0, -1], 11.3333], [[3.6667, 6.3333], [0, 1], [-1, 0], 11.3333], [[6.3333, 20.3333], [1, 0], [0, 1], 9.1707]];
const song = ([, [dx, dy], [nx, ny]], l, h) => { const D = (u, o = 0) => `${s(dx * u + nx * o)} ${s(dy * u + ny * o)}`, p = l / 2; return `c${D(p * 0.5)} ${D(p * 0.45, h)} ${D(p, h)}c${D(p * 0.55)} ${D(p * 0.5, -h)} ${D(p, -h)}`; };
/** Bướu đặc ở mép ngoài, cao h; lùi vào trong 1 đơn vị cho liền khối với mảng. */
const buou = (c, h, mep) => { const [[x, y],  , [nx, ny], l] = c, X = x + nx * mep, Y = y + ny * mep; return `M${s(X - nx)} ${s(Y - ny)}l${nx} ${ny}${song(c, l, h)}l${-nx} ${-ny}Z`; };
// Bản Fill Duo thân mũi tên dài hơn một chút nên có thân động riêng (`cand`).
const DUO = (x) => x.replace('data-part="can"', 'data-part="cand"');
const MIENG = "M15.0907 21.3333c1.7813 0 2.6747-2.1547 1.4147-3.4147l-1.5-1.5 1.4147-1.4147 1.5 1.5c1.26 1.26 3.4147.368 3.4147-1.4147H36V36H15.0907Z";
const GOCK = "M20.3333 6.3333C20.3333 4.86 19.14 3.6667 17.6667 3.6667M6.3333 3.6667C4.86 3.6667 3.6667 4.86 3.6667 6.3333M3.6667 17.6667C3.6667 19.14 4.86 20.3333 6.3333 20.3333M15.504 20.3333C17.2867 20.3333 18.1787 18.1787 16.9187 16.9187";
const YEN = "M16.9187 16.9187C18.1787 18.1787 17.2867 20.3333 15.504 20.3333H6.3333C4.86 20.3333 3.6667 19.14 3.6667 17.6667V6.3333C3.6667 4.86 4.86 3.6667 6.3333 3.6667H17.6667C19.14 3.6667 20.3333 4.86 20.3333 6.3333V15";
const o4 = (a, r) => `M${s(a + r)} ${s(a)}H${s(24 - a - r)}A${r} ${r} 0 0 1 ${s(24 - a)} ${s(a + r)}V${s(24 - a - r)}A${r} ${r} 0 0 1 ${s(24 - a - r)} ${s(24 - a)}H${s(a + r)}A${r} ${r} 0 0 1 ${s(a)} ${s(24 - a - r)}V${s(a + r)}A${r} ${r} 0 0 1 ${s(a + r)} ${s(a)}Z`;
/** luc: lúc từng cạnh phồng hết cỡ; rong: từ lúc nhú tới lúc hết cỡ; cao: cao bao nhiêu; root: cả icon giật theo. */
export const phut = (dur, { luc, rong, cao }, root, ten) => {
  const het = Math.ceil(luc[3] + rong * 1.15) + 8, op = { yen: `0L 1, 1L 0, ${het}L 0, ${het + 1}L 1`, dong: `0L 0, 1L 1, ${het}L 1, ${het + 1}L 0` }, moc = luc.map((t) => `${t - rong}L 0, ${t}S 1, ${t + rong * 1.15}S 0`), P = moc.map((m, i) => { const f = doc("tx", m, dur), d = dangNe(dur, TEN[i], (t) => [f(t)], [0.25]), c = d.bp[TEN[i] + 0]; c.op = `${c.op.replace("0L 1", "0L 0, 1L 1")}, ${het}L 1, ${het + 1}L 0`; return d; }); // cạnh thẳng rời chỉ hiện trong lúc nước chạy, còn lại khung là một nét liền
  const bu = [0, 1].flatMap((mep) => CANH.map(([[x, y], , [nx, ny]], i) => [`bu${mep}${TEN[i]}`, { o: i % 2 ? `12 ${s(y + ny * mep)}` : `${s(x + nx * mep)} 12`, [nx ? "sx" : "sy"]: `0L 0, ${moc[i]}`, op: op.dong }])); // gốc co giãn nằm đúng mép mảng: bu0 cho nền Outline Duo, bu1 cho hai bản tô
  const vien = net("yen", YEN) + net("goc", GOCK, 1, `${AN} style="stroke-linecap:butt"`) + CANH.map((c, i) => lopDang(P[i], ([h]) => `M${c[0].map(s).join(" ")}${h ? song(c, c[3], h * cao) : `l${s(c[1][0] * c[3])} ${s(c[1][1] * c[3])}`}`, "net").replace("\" />", `" ${AN}/>`)).join("");
  const to = (a, r, mep, c) => mang("than", o4(a, r), c) + CANH.map((q, i) => mang(`bu${mep}${TEN[i]}`, buou(q, cao, mep), c, AN)).join("");
  return {
    spec: spec(dur, { root: { o: "12 12", ...root }, ...Object.assign({}, ...P.map((p) => p.bp)), ...Object.fromEntries(bu), yen: { o: "12 12", op: op.yen }, goc: { o: "12 12", op: op.dong }, than: { o: "12 12" }, ...nhe({ ...tenKeo(dur, T, ten), cand: tenKeo(dur, TD, ten).can }) }, { tron: true }),
    ve: {
      outline: vien + veTenKhung(T), "outline-duo": mo(0.3, to(4, 2.56, 0, 2)) + vien + veTen(T, 1),
      fill: khoet(den("than", MIENG) + veTen(T, 1, (p, d, x) => netDen(p, d, 2, x)), to(2.6667, 3.6667, 1, 1)), "fill-duo": mo(0.4, to(2.6667, 3.6667, 1, 2)) + DUO(veTen(TD, 1)),
    },
  };
};
export default {
  y: "Khung là ống nước cuộn vòng: đầu ống bên phải nuốt một ngụm, ống phồng lên lần lượt ở vách phải, nóc, vách trái rồi đáy, mũi tên bị hút thụt lại, ngụm nước tới khúc cuộn góc dưới phải thì phụt, mũi tên vọt lên góc trên trái giật cả khung theo",
  ...phut(960, {
    luc: [95, 170, 245, 320], rong: 75, cao: 1.9,
  }, {
    tx: "180S 0, 385S .5, 435L .5, 540O -1.5, 590L -1.5, 750G .25, 870S 0", ty: "385S .4, 435L .4, 540O -1.7, 590L -1.7, 750G .35, 870S 0",
  }, {
    mui: "220L 0, 375S -2.7, 395L -2.7, 450F 2.6, 495O 3.2, 580L 3.1, 750G -.5, 880S 0", cup: "220L 0, 375S -6, 395L -6, 445S 8, 525S -3, 660S 0",
  }),
};
