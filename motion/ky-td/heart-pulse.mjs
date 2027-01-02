import { spec, doc, ghi } from "./_td.mjs";
import { net, mang, khoet, den, AN } from "../ky/_dung.mjs";
import goc from "../ky/heart-pulse.mjs";
// Đường nhịp tách ba khúc: đỉnh ở giữa, hai dây hai bên xoay quanh chỗ nối; mỗi dây có một bản trượt ra ngoài theo đúng hướng dây để dài thêm mà đầu nét vẫn tròn.
const KHUC = [["dinh", "M7.6667 12.3333L9.6667 8.3333L14 15.6667L16 11.6667"], ["day1", "M1 12.3333H7.6667"], ["dai1", "M1 12.3333H7.6667"], ["day2", "M16 11.6667H23"], ["dai2", "M16 11.6667H23"]];
const an = (p) => (/^dai/.test(p) ? AN : ""), mach = (c) => KHUC.map(([p, d]) => net(p, d, c, an(p))).join("");
const MASK = KHUC.map(([p, d]) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${d}" ${an(p)}/>`).join("");
const lay = (k, re) => [...goc.ve[k].matchAll(/<path[^>]*>/g)].map((m) => m[0]).filter((s) => re.test(s)).join("");
const KHOI = /data-part="tim" fill="#000" d="([^"]+)"/.exec(goc.ve.fill)[1];
const DUR = 940, R1 = "135S 5, 165L 5, 330O -10, 420S -8, 585S 7, 740S -2, 870S 0", R2 = "135S -5, 165L -5, 350O 10, 440S 8, 595S -7, 750S 2, 880S 0";
// Khúc nối dài: cùng góc với dây, trượt dọc theo dây một quãng dai (trái âm, phải dương).
const dai = (r, moc) => { const g = doc("r", r, DUR), e = doc("tx", moc, DUR), q = (t) => (g(t) * Math.PI) / 180; return { r, tx: ghi((t) => e(t) * Math.cos(q(t)), DUR), ty: ghi((t) => e(t) * Math.sin(q(t)), DUR), op: "0L 0, 110L 0, 111L 1, 780L 1, 781L 0" }; };
export default {
  y: "Tim trĩu xuống trên đường nhịp, nhịp đập vọt qua từ trái sang phải kéo dài đường kẻ ra ngoài cả hai mép khung, đỉnh sóng dựng cao hất quả tim bắn vọt lên phồng to, rồi tim rơi xuống hụp quá đà, đường kẻ võng theo và thu về",
  spec: spec(DUR, {
    song: { o: "12 12", ty: "135S 1.3, 165L 1.3, 345S -4.5, 425S -4.2, 570F 1.9, 720S -.6, 860S 0", r: "165L 0, 350O -7, 430S -5, 570S 0" },
    tim: { o: "12 12", up: "song", sx: "135S 1.05, 165L 1.05, 290O 1.1, 420S 1.02, 560S .98, 615O 1.08, 740S .99, 860S 1", sy: "135S .92, 165L .92, 290O 1.12, 420S 1.02, 560S 1.02, 615O .88, 740S 1.03, 860S 1" },
    dinh: { o: "12 12", up: "song", sy: "135S .85, 165L .85, 280O 1.4, 430S 1.1, 570S 1, 650S .88, 800S 1" },
    day1: { o: "7.6667 12.3333", up: "song", r: R1 },
    dai1: { o: "7.6667 12.3333", up: "song", ...dai(R1, "110L 0, 270O -3.2, 540S -2.8, 740S 0") },
    day2: { o: "16 11.6667", up: "song", r: R2 },
    dai2: { o: "16 11.6667", up: "song", ...dai(R2, "230L 0, 390O 3.2, 570S 2.8, 770S 0") },
  }, { tron: true }),
  ve: {
    outline: lay("outline", /"tim"/) + mach(2),
    "outline-duo": lay("outline-duo", /"tim"/) + mach(1),
    fill: khoet(den("tim", KHOI), mach(1), "n") + khoet(MASK, lay("fill", /data-part="tim"(?! fill="#000")/), "t"),
    "fill-duo": mang("tim", KHOI, 2, 'opacity=".4"') + mach(1),
  },
};
