import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { lun } from "./circle-arrow-down.mjs";
import { vongHe } from "./circle-arrow-in.mjs";
import { netDen } from "./file.mjs";
import { k60 } from "./repeat-2.mjs";
const TICH = "M8.3333 10.2307L12.0253 14.3333L20.3333 3.6667", DUOI = "M15.5 9.8722L20.3333 3.6667";
const CUNG = "M14.8627 4.1797C13.97 3.8504 13.0071 3.6667 12 3.6667C7.3973 3.6667 3.6667 7.3973 3.6667 12C3.6667 16.6027 7.3973 20.3333 12 20.3333C16.6027 20.3333 20.3333 16.6027 20.3333 12C20.3333 11.4459 20.2783 10.9048 20.1745 10.3812";
const dia = (r) => `M${+(12 - r).toFixed(4)} 12a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, D8 = dia(8.3333), D9 = dia(9.3333);
// Miệng vòng nằm giữa -69,9 và -11,2 độ. Lực chạy dọc đuôi tích (308 độ).
const H = 308, HE = 29.35, V = vongHe({ tam: [12, 12], r: 8.3333, h: -40.54, he: [HE], huong: H });
const GOC = ["m19.46 6.416-6.6453 8.532c-.1827.2333-.4587.3747-.7533.3853-.012 0-.024 0-.0347 0-.2827 0-.5533-.12-.744-.3307l-3.6933-4.1027c-.3693-.4107-.336-1.0427.0747-1.4133s1.0413-.3373 1.4133.0747l2.8933 3.216L18.0787 4.9333c-1.6347-1.4093-3.7573-2.2667-6.0787-2.2667-5.1453 0-9.3333 4.1867-9.3333 9.3333s4.188 9.3333 9.3333 9.3333 9.3333-4.1867 9.3333-9.3333c0-2.096-.7027-4.0253-1.8733-5.584Z", "m19.46 6.416 1.6627-2.1347c.34-.436.2613-1.064-.1747-1.404-.436-.34-1.0653-.2613-1.404.1747l-1.4653 1.8813c.5133.4413.9747.94 1.3813 1.4813Z"];
// Bản tô lúc động: mặt nạ chỉ giữ đúng phần đĩa (hay đúng phần đuôi ngoài đĩa), mực là một tấm phủ kín. Hình nghỉ dùng đường gốc.
const che = (id, trong, c) => `<mask id="ID${id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${trong}</mask><g data-lop="" mask="url(#ID${id})">${mang("vm", "M-8-8h40v40h-40z", c, AN)}</g>`;
/** tich: kênh của dấu tích, gốc là khuỷu (d .34 là đuôi vừa lọt hẳn vào trong vòng); he: miệng mở thêm mỗi bên, độ (-29.35 là kín); dat, doc, ngang: vòng bị hích theo hướng đuôi; loe: các lần miệng rãnh ở bản tô toác ra mỗi bên, độ (mỗi lần một dãy mốc, rãnh chỉ hiện trong dãy đó). Mốc theo số khung 60 Hz. */
export const go = (dur, { tich, he, dat, doc = "1L 0", ngang = "1L 0", loe }) => {
  const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k === "o" ? m : k60(m)])), v = K({ he, dat, doc, ngang }), L = { h: H, dat: v.dat, doc: v.doc, ngang: v.ngang }, T = K({ o: "12.0253 14.3333", ...tich });
  // Miệng rãnh dạt theo đĩa (không theo dấu tích), nên đỉnh rãnh luôn nằm sâu trong đĩa dù tích phóng ra xa.
  const q = loe.map(k60), dd = lun(dur, L, 9.3333, [12, 12], 8.3333);
  const W = (s) => ({ o: "15.5 9.8722", tx: dd.tx, ty: dd.ty, r: q.join(", ").replace(/ (-?[\d.]+)(?=,|$)/g, (_, x) => ` ${s * x || 0}`), op: "0L 0, " + q.map((x) => x.split(",").map(parseFloat)).map((m) => `${m[0]}L 0, ${m[0] + 1}L 1, ${m.at(-1)}L 1, ${m.at(-1) + 1}L 0`).join(", ") });
  const v12 = V.di(dur, { he: v.he, ...L });
  for (const k of ["v1", "v2"]) v12[k].op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  return spec(dur, {
    ...v12, dd, tich: T, wa: W(1), wb: W(-1), wm: W(0),
    vm: { o: "12 12", op: `0L 0, 1L 0, 2L 1, ${dur - 3}L 1, ${dur - 2}L 0` }, yen: { o: "12 12", op: `0L 1, 2L 1, 3L 0, ${dur - 5}L 0, ${dur - 4}L 1` },
  }, { tron: true });
};
const loe = ["wa", "wb", "wm"].map((k) => netDen(k, DUOI, 1.9, AN)).join("");
export const VE = {
  outline: net("yen", CUNG) + V.net(1) + net("tich", TICH, 2), "outline-duo": mang("vg", D8, 2, 'opacity=".3"') + net("yen", CUNG) + V.net(1) + net("tich", TICH),
  fill: mang("yen", GOC[0]) + mang("yen", GOC[1], 2) + che("a", `<path data-part="dd" fill="#fff" d="${D9}"/>` + netDen("tich", TICH) + loe, 1)
    + che("b", netDen("tich", TICH).replace("#000", "#fff") + `<path data-part="dd" fill="#000" d="${D9}"/>`, 2),
  "fill-duo": khoet(loe, mang("dd", D9, 2, 'opacity=".4"'), "a") + net("tich", TICH),
};
export default {
  y: "Gõ cửa: đuôi dấu tích rụt vào trong, miệng vòng khép kín như cánh cửa, đuôi gõ một cái cửa chỉ hé rồi sập, cái thứ hai húc tung cửa toác rộng, hai cánh khép hụt rồi đứng lại đúng chỗ",
  spec: go(980, {
    tich: { d: "9S .44, 11L .44, 14F .28, 17L .28, 21S .5, 23L .5, 29F 0", r: "9S -7, 12L -7, 14F -1, 17L -1, 21S -9, 23L -9, 29F 3, 34O 5, 46S -1.5, 56S 0", tx: "23L 0, 30O 1, 34L 1, 47S 0", ty: "23L 0, 30O -1, 34L -1, 47S 0" },
    he: "3L 0, 11S -29.35, 13L -29.35, 15O -11, 18L -11, 22S -29.35, 25L -29.35, 30O 26, 34L 26, 44S -5, 52S 2, 57S 0",
    dat: "13L 0, 15O 1, 18L 1, 22S -.3, 26L -.3, 31O 1.7, 35L 1.7, 47S -.3, 57S 0",
    loe: ["13L 0, 15O 9, 18L 9, 20S 2", "28L 0, 31O 13, 35L 13, 44S 0"],
  }),
  ve: VE,
};
