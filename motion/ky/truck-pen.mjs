import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { xeTai, nhunXe } from "./truck-check.mjs";
const BUT = "M3.5459 6.20419L6.7071 3.043C7.0976 2.6525 7.0976 2.0193 6.7071 1.6288L6.1213 1.043C5.7308 .6525 5.0976 .6525 4.7071 1.043L1.5459 4.20419L.7501 7.00009L3.5459 6.20419Z";
const BUTT = "M7.1146 .97338L6.7792 .63798C6.119-.02362 4.9662-.02312 4.3041 .63748L1.1429 3.79858C1.0623 3.87918 1.0013 3.97678 .9642 4.08418L.0433 6.75508C-.0505 7.02658 .0189 7.32738 .222 7.52998C.3651 7.67308 .5565 7.74968 .7523 7.74968C.8343 7.74968 .9169 7.73648 .9969 7.70868L3.6678 6.78778C3.7752 6.75068 3.8729 6.68968 3.9534 6.60908L7.1145 3.44798C7.4451 3.11738 7.6272 2.67798 7.6272 2.21068C7.6272 1.74288 7.4452 1.30348 7.1146 .97338Z";
const BUTD = "M4.30169 .64243C4.98508-.04097 6.09316-.04097 6.77655 .64243L7.11235 .97823C7.79574 1.66162 7.79574 2.7697 7.11235 3.45309L3.95115 6.61429C3.87066 6.69478 3.77291 6.75589 3.6653 6.79299L.99445 7.71389C.72332 7.8074 .42254 7.73803 .2197 7.5352C.01686 7.33237-.05252 7.0316 .04097 6.76041L.96178 4.08951C.99888 3.98189 1.06 3.88412 1.14049 3.80363L4.30169 .64243Z";
// Cùng động từ với credit-card-pen: ngòi viết một gợn từ trái sang phải, nét mực là đúng vết ngòi đi qua, bút dựng dần lên. Ở đây ngòi tì xuống thùng xe nên xe trĩu theo suốt lúc viết.
const [T0, T1, N] = [150, 510, 24], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 0.85 + 2.4 * e, y: 7.2 + 1.3 * e * (2 - e) - 0.24 * (1 - Math.cos(2 * Math.PI * e)), r: 5 - 19 * Math.min(1, e * 1.1) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.5, het = 1 - lui / dai[N];
const MUC = "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L");
const lo = (d) => den("but", d, 'stroke="#000" stroke-width="2.6" stroke-linejoin="round"') + netDen("muc", MUC, 3.6, AN);
const ve = xeTai({
  v: 0.5, vD: 0.4996, noc: 9.8952, vai: 10,
  nen: [0.75, "M.75 9.24805C.9555 9.24817 1.16287 9.22184 1.36621 9.16406L4.16211 8.36816L4.29883 8.32422C4.61466 8.21195 4.90091 8.03068 5.13672 7.79492L8.29785 4.63379C8.3721 4.5528 8.45001 4.47385 8.51953 4.38867C8.84114 3.99435 9.05489 3.54236 9.16406 3.07129", 3.0713],
  to: "M0 9.12054C.24172 9.20577 .49588 9.24966 .75231 9.24966C.99493 9.24966 1.24582 9.20988 1.48928 9.12555L4.15757 8.20556C4.479 8.09452 4.7728 7.91109 5.01473 7.66907L8.17517 4.50862C8.71823 3.96556 9.04743 3.25764 9.11446 2.5",
  toD: "M0 9.12619C.47093 9.29261 .99333 9.30097 1.48346 9.13196L4.15426 8.21106C4.4771 8.09974 4.77036 7.91639 5.01181 7.67494L8.17301 4.51374C8.73512 3.95164 9.04827 3.23484 9.11248 2.50037",
  ho: lo(BUTT), hoD: lo(BUTD),
}, (c, s) => (/fill/.test(s) ? mang("but", s === "fill" ? BUTT : BUTD, c) : (s === "outline-duo" ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c)));
// Thân bút hạ vào lòng thùng xe nên nền nhạt Outline Duo cũng hở theo bút.
ve["outline-duo"] = ve["outline-duo"].replace(/<g data-lop="" opacity="0\.3">.*?<\/g>/, (g) => khoet(lo(BUTT), g, "n"));
const xe = nhunXe(195, { v: 0.5, lun: 1.5, chui: 1.6, nay: 0.3, dai: 345, giu: 35, ve: 130 });
// Xe bị ghì lâu nên buồng lái về đúng tầm thùng xe trong lúc giữ, đáy xe không gãy bậc.
xe.cabin.ty = "195L 0, 285S -.4, 520G 0, 595L 0, 660S .25, 760G -.12, 880G 0";
// Nóc xe ngả ra xa thân bút trong lúc viết.
xe.than.k = "195L 0, 495S -5, 575L -5, 705G 0";
xe.than.sx = "2L .987, 195L .987, 495S .968, 575L .968, 705G .985, 898L .987, 899.3L 1";
export default {
  y: "Bút tì xuống viết một nét gợn trên thùng xe, xe trĩu dần dưới ngòi bút, bút nhấc về chỗ thì xe được thả, nẩy lên quá một chút rồi đứng yên, bánh bám đất",
  spec: spec(900, {
    but: { o: ".75 7", tx: `2L .12, ${moc((v) => v.x - 0.75)}, 540L 2.48, 660G .12, 897L .12, 899L 0`, ty: `2L .12, ${moc((v) => v.y - 7)}, 540L 1.5, 690G .12, 897L .12, 899L 0`, s: `130O .84, 170L .84, 460G 1`, r: `${moc((v) => v.r)}, 545L -13, 700G 1, 850G 0` },
    muc: { o: "2.6 8", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 525L ${n2(1 - Math.max(0, dai[N] - lui) / dai[N])}, 575G ${n2(-het)}`, op: `${T0 - 1}L 0, ${T0}L 1, 574L 1, 575L 0` },
    ...xe,
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, v + net("muc", MUC, 1, AN)])),
};
