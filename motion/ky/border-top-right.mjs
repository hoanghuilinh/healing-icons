import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { CO, luoi, nhan, veVien } from "./border-bottom.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Vòi sen: vạch là ống nước chạy lên mép phải rồi ra trần; nước dồn tới làm ống bật căng, chấm là giọt rơi xuống từng cột =====
// Lưới lặp lại sau mỗi 8,3333 nên cả dòng rơi đúng một nhịp: giọt cũ chảy hết ở đáy, giọt mới rỉ ra từ dưới ống, tới nơi là trùng hình nghỉ.
const s = (n) => +n.toFixed(2), NHIP = 8.3333, C = luoi((c, r) => r === 0 || c === 4), o = ({ x, y }) => `${x} ${y}`;
/** ong: [giữa, đầu] mốc trần ống võng xuống (âm là vểnh lên); vach: mốc cạnh phải phồng sang phải; roi: mốc rơi (1 là đủ một nhịp); tre: mỗi cột bên trái rơi sau bao nhiêu ms; day: giọt tắt dần từ sâu bao nhiêu tới bao nhiêu dưới hàng cuối. */
export const voiSen = (dur, { ong, vach, roi, tre, day, buoc }) => {
  const [A, B, M] = [...ong, vach].map((m) => doc("tx", m, dur)), ep = (v, k) => Math.sign(v) * (Math.abs(v) < 1.5 ? Math.abs(v) : 1.5 + (Math.abs(v) - 1.5) * k) /* phần vểnh xa nấc thưa gấp đôi */, G = buoc && giuNac(dur, (t) => [ep(B(t), 0.5)], [buoc]), b0 = Math.min(...ong[1].match(/-[\d.]+/g)), luc0 = parseFloat(new RegExp(`([\\d.]+)[OGS] ${b0}`).exec(ong[1])?.[1] ?? 0);
  // buoc: cả ống đổi dáng chung một nấc theo đầu ống (lượt đi lượt về dùng lại dáng), dùng khi biên độ lớn.
  const P = dangNe(dur, "v", buoc ? (t) => { const v = ep(G(t)[0], 2); return [(v * A(luc0)) / b0, v, (v * M(luc0)) / b0]; } : giuNac(dur, (t) => [A(t), B(t), M(t)], [0.3, 0.45, 0.3]), [0.01, 0.01, 0.01]);
  const tran = (a, b, y) => `${s(y + 2 * a - b / 2)} 3.67 ${s(y + b)}`;
  const duong = ([a, b, m]) => (a || b || m ? `M20.33 20.33Q${s(20.33 + 2 * m)} 12 20.33 3.67Q12 ${tran(a, b, 3.67)}` : "M20.3333 20.3333V3.6667H3.6667");
  const nen = ([a, b, m]) => (a || b || m ? `M20.67 20.67Q${s(20.67 + 2 * m)} 12 20.67 3.33Q12 ${s(3.33 + 2 * a - b / 2)} 3.33 ${s(3.33 + b)}V20.67Z` : "M20.6667 3.3333H3.3333V20.6667H20.6667Z");
  // Độ cao của tim ống ở cột x.
  const cao = (x, t) => { const u = (20.3333 - x) / 16.6667; return 3.6667 + 2 * u * (1 - u) * (2 * A(t) - B(t) / 2) + u * u * B(t); };
  const HET = dur - 3, bp = { yen: { o: "12 12", op: `0L 1, 1L 0, ${HET}L 0, ${HET + 1}L 1` } }, nhom = [], T = Array.from({ length: dur * 2 }, (_, i) => i / 2);
  const ten = (p, cham, them) => { nhom.push([p, cham]); bp[p] = { o: o(cham[0]), ...them }; };
  for (const c of [0, 1, 2, 3]) {
    const tr = tre * (3 - c), ty = nhan(roi, NHIP, tr), Y = doc("ty", ty, dur), hien = `0L 0, 1L 1, ${HET}L 1, ${HET + 1}L 0`, luc = (v) => T.find((t) => Y(t) >= v);
    const cot = C.filter((d) => d.c === c);
    ten(`o${c}`, cot.filter((d) => d.y + NHIP < 21), { ty, op: hien });
    for (const d of cot.filter((d) => d.y + NHIP > 21)) { const a = luc(CO[4] + day[0] - d.y), b = luc(CO[4] + day[1] - d.y); ten(`r${c}${d.r}`, [d], { ty, s: `${a}L 1, ${b}L .25`, op: `0L 0, 1L 1, ${b}L 1, ${b + 1}L 0` }); }
    // Giọt mới: ghi theo chỗ sẽ tới, chỉ hiện khi tim giọt trùng tim ống. Giọt đầu ngậm sẵn trong ống, ống vồng lên bao nhiêu thì cả hàng giọt mới đi từ cao hơn bấy nhiêu.
    const mo = parseFloat(roi) + tr + 12;
    for (const d of cot.filter((d) => d.y - NHIP < 4)) {
      const trong = d.y - NHIP > 3, k = NHIP + Math.max(0, 3.4167 - cao(d.x, mo)), moc = nhan(roi, k, tr).split(", ").filter((m) => !/^0L/.test(m)).map((m) => m.replace(/(\S+)$/, (v) => s(+v - k))).join(", "), Z = doc("ty", `0L ${-k}, ${moc}`, dur);
      const a = trong ? mo : T.find((t) => t > mo && d.y + Z(t) >= cao(d.x, t) + 0.2) + 8;
      ten(`m${c}${d.r}`, [d], { ty: `0L ${s(-k)}, ${moc}`, op: `0L 0, ${a}L 0, ${a + 1}L 1, ${HET}L 1, ${HET + 1}L 0` });
    }
  }
  return { spec: spec(dur, { ...P.bp, ...bp }, { tron: true }), ve: veVien({ vach: (c) => lopDang(P, duong, "net", c), nen: lopDang(P, nen, "mang", 2), nhom: [["yen", C]], an: nhom }) };
};
const { spec: sp, ve } = voiSen(900, {
  ong: ["110S .3, 140L .3, 260O -1, 340L -1, 520G .3, 680S 0", "110S .95, 145L .95, 285O -1.45, 350L -1.45, 540G .5, 700S 0"], vach: "110S -.5, 130L -.5, 235O .9, 320L .9, 500G -.2, 660S 0",
  roi: "175L 0, 490S 1.06, 640S .982, 760S 1", tre: 32, day: [0.05, 0.5],
});
export default { y: "Vòi sen: vạch là ống nước chạy lên mép phải rồi ra trần, ống xìu xuống một chút rồi nước dồn tới, ống bật căng vồng lên, chấm là những giọt nước tuôn xuống từng cột từ phải sang trái, giọt cũ chảy hết ở đáy, giọt mới rỉ ra từ dưới ống, rồi vòi khoá, giọt dừng đúng hàng", spec: sp, ve };
