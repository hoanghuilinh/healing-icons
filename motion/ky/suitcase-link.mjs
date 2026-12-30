import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vali } from "./suitcase-refresh.mjs";
// Mẫu dấu mắt xích như file-link. Lúc động, thanh giữa là hai nét gối lên nhau, trượt vào ra theo dây nên nét vẫn đủ dày; lúc nghỉ là một nét liền (t).
const M1 = "M12 16.25H11.5C10.5335 16.25 9.75 15.4665 9.75 14.5V13.5C9.75 12.5335 10.5335 11.75 11.5 11.75H12", M2 = "M15 16.25H15.5C16.4665 16.25 17.25 15.4665 17.25 14.5V13.5C17.25 12.5335 16.4665 11.75 15.5 11.75H15";
const G1 = "M12.25 14H13.9", G2 = "M13.1 14H14.75", xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t", "M12.25 14H14.75", c) + net("t1", G1, c, AN) + net("t2", G2, c, AN);
// Khoảng hở 1,3 ôm theo từng mắt xích, giữ chỗ lõm giữa hai mắt của hình gốc.
const HO = [["m1", M1], ["m2", M2], ["t1", G1], ["t2", G2]].map(([p, d]) => netDen(p, d, 4.08).replace('fill="none"', 'fill="#000"')).join("");
const DUR = 880, HIEN = `0L 0, 1L 1, ${DUR - 6}L 1, ${DUR - 5}L 0`, T = 325, A = T + 100, B = A + 30, C = B + 165, D = C + 140;
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng rồi giật căng xuống góc, lôi vali chúi theo trong khi quai xách bị móc lại ngả nghiêng, dây nhả thì vali bật ngược về và quai quật qua",
  spec: spec(DUR, {
    xich: { o: "13.5 14", r: `160O 10, 185L 10, ${T}F -10, ${B}L -9, ${C}G 2, ${D}G 0`, tx: `2L -.12, 160O -.3, 185L -.3, ${T}F -.2, ${B}L -.24, ${C}G -.16, 878.6L -.12, 879.3L 0`, ty: `160O -.5, 185L -.5, ${T}F .3, ${B}L .35, ${C}G -.1, ${D}G 0` },
    m1: { o: "11 14", up: "xich", tx: `160O .42, 185L .42, ${T}F 0, ${A}O .15, ${B}L .15, ${C}G 0` },
    m2: { o: "16 14", up: "xich", tx: `160O -.45, 185L -.45, ${T}F .05, ${B}L .05, ${C}G -.1, ${D}G 0` },
    t: { o: "13.5 14", up: "xich", op: `0L 1, 1L 0, ${DUR - 6}L 0, ${DUR - 5}L 1` },
    t1: { o: "13 14", up: "xich", tx: `160O .1, 185L .1, ${T}F 0, ${A}O .12, ${B}L .12, ${C}G 0`, op: HIEN },
    t2: { o: "14 14", up: "xich", tx: `160O -.1, 185L -.1, ${T}F .04, ${B}L .04, ${C}G 0`, op: HIEN },
    than: { o: "9 4", tx: `${T}L 0, ${A}O .75, ${B}L .75, ${C}G -.4, ${D}G 0`, ty: `${T}L 0, ${A}O .7, ${B}L .7, ${C}G -.1, ${D}G 0`, r: `${T}L 0, ${A}O 1, ${B}L 1, ${C}G -.6, ${D}G 0` },
    quai: { o: "9 1.25", k: `${T}L 0, ${A}O 13, ${B}L 13, ${C + 15}G -9, ${D + 30}G 0`, ty: `${T}L 0, ${A}O .2, ${B}L .2, ${C}G 0` },
  }, { tron: true }),
  ve: vali({
    mep: [8.80988, 6.8259], ho: HO, hoN: HO,
    nen: "M7.5 14.5V13.5C7.5 11.2944 9.2944 9.5 11.5 9.5H12C12.5783 9.5 13.101 9.72531 13.5 10.0852C13.899 9.72531 14.4217 9.5 15 9.5H15.5C15.7061 9.5 15.9261 9.50183 16.1235 9.53333C16.1721 9.54113 16.2117 9.52939 16.25 9.47839V6.75C16.25 5.645 15.355 4.75 14.25 4.75H3.75C2.645 4.75 1.75 5.645 1.75 6.75V13C1.75 14.105 2.645 15 3.75 15L7.55051 15.25C7.52951 15.0845 7.5 14.6711 7.5 14.5Z",
    to: "M7.79076 16C7.60325 15.5368 7.5 15.0305 7.5 14.5V13.5C7.5 11.2909 9.29086 9.5 11.5 9.5H15.5C16.0305 9.5 16.5368 9.60325 17 9.79076V",
    toD: "M7.798 16a4 4 0 0 1-.298-1.5v-1c0-2.206 1.794-4 4-4h.5c.578 0 1.101 .225 1.5 .585c.399-.36 .922-.585 1.5-.585h.5c.531 0 1.036 .109 1.5 .298V",
  }, xich),
};
