import { spec, doc } from "./_td.mjs";
import { net, AN } from "../ky/_dung.mjs";
import goc from "../ky/eye-slash.mjs";
const DUR = 1050, a = 385, b = 530, G = "12 12";
// Vạch rút về góc còn một mẩu nằm hẳn ngoài mắt, rồi chém xuống hết chiều dài: vọt nhanh dần rồi chạy đều, mũi vạch đi dưới 4 đơn vị mỗi khung.
const D = `10L 0, 212S .86, ${a}L .86, ${a + 45}F .71, ${b}L 0`, X = (k) => `10L 0, 212S ${2 * k}, ${a}L ${2 * k}, ${a + 45}F ${1.6 * k}, ${b}L ${-0.8 * k}, ${b + 45}O ${-1.2 * k}, 790S ${0.2 * k}, 900S 0`;
const fd = doc("d", D, DUR), fx = doc("tx", X(1), DUR), mui = (t) => 2.667 + 18.667 * 1.01 * fd(t) + fx(t);
/** Lúc mũi vạch đi qua hoành độ x: khi rút lên, khi chém xuống. */
const len = (x) => { let t = 20; while (t < 250 && mui(t) < x) t++; return t; }, xuong = (x) => { let t = a; while (t < b && mui(t) > x) t++; return t; };
// Nét nối: mọc khi mũi vạch rút từ x1 qua x2, đứt khi mũi vạch chém từ x3 xuống x4.
const noi = (x1, x2, x3, x4, up = "mat", them = {}) => { const p = len(x1), q = Math.max(p + 30, len(x2)), u = xuong(x3), v = Math.max(u + 12, xuong(x4)); return { o: G, up, ...them, d: `0L 1, ${p}L 1, ${q}S 0, ${u}L 0, ${v}L 1`, op: `0L 0, ${p}L 0, ${p + 1}L 1, ${v - 1}L 1, ${v}L 0` }; };
const VACHD = { d: D, tx: X(1), ty: X(-1) };
// Đoạn mí trên bên phải nấp dưới khe của vạch lúc nghỉ, và vòng con ngươi khép trọn.
const NOI3 = "M20.436 9.2201C19.738 8.267 18.796 7.244 17.5895 6.4104", VONG = "M9.4073 14.5928A3.6667 3.6667 0 0 0 14.5927 9.4072";
const dai = (s) => s.replace(/M9\.4073 14\.5928A[\d. ]+13\.8333/, VONG) + net("noi3", NOI3, 1, AN);
// Mắt bị chém thì dẹp xuống; cả hình (gồm vạch) rơi cùng nhau nên vết cắt luôn khớp.
const sup = (v) => `${b - 20}L 0, ${b + 75}O ${v}, ${b + 130}L ${v}, 800S 0`;
// Mí mở cao thì con ngươi nở đều ra, không bị kéo dài theo thành mắt mèo.
const CON = { sy: `165L 1, 335S .91, ${b - 30}L .91, ${b + 40}O 1`, sx: `165L 1, 335S 1.05, ${b - 30}L 1.05, ${b + 40}O 1` };
const con = (s) => s.replace(/data-part="mat"([^>]*d="M(?:9\.4073 14\.5928A|12 16a))/g, 'data-part="con"$1');
export default {
  y: "Vạch bay ra khỏi góc thì mắt liền lại, nhún xuống rồi trợn to rướn lên khỏi khung, vạch lao xuống chém phập đập cả mắt rơi tụt xuống, mí sụp dẹp, rồi mắt nâng mí trở về",
  spec: spec(DUR, {
    root: { o: G, ty: `60L 0, 165S 1, 335S -2.9, ${a}S -3.05, ${b - 22}L -2.95, ${b + 120}S 3.3, ${b + 165}S 3.1, 850S -.35, 960S 0` },
    mat: { o: G, sy: `60L 1, 165S .93, 335S 1.19, ${a}S 1.2, ${b - 30}L 1.18, ${b + 75}O .76, ${b + 140}S .78, 830S 1.03, 940S 1`, sx: `165L 1, 335S 1.05, ${b - 30}L 1.05, ${b + 40}O 1`, tx: sup(-0.6), ty: sup(0.3) },
    vach: { o: G, ...VACHD }, khem: { o: G, up: "mat", d: "40L 0, 150S 1, 151L 1", op: "0L 1" }, khen: { o: G, ...VACHD, tx2: `55S -1.36, ${b - 20}L -1.36, ${b + 40}G 0`, ty2: `55S -1.36, ${b - 20}L -1.36, ${b + 40}G 0` },
    tren: { o: G, up: "mat", d: sup(0.07) }, con: { o: G, up: "mat", ...CON }, nguoi: { o: G, up: "mat", ...CON, d: sup(0.09) },
    noi: noi(6.4, 10, 12.5, 8.5), noin: noi(11, 17, 17, 12, "mat", CON), noi3: noi(19.2, 20.4, 20.4, 18.5),
    nuan: { o: G, up: "mat", ...CON, op: `0L 0, ${len(13)}L 0, ${len(15)}L 1, ${xuong(16)}L 1, ${xuong(13) + 2}L 0` },
  }, { tron: true }),
  ve: { outline: dai(goc.ve.outline), "outline-duo": dai(con(goc.ve["outline-duo"])), fill: con(goc.ve.fill), "fill-duo": con(goc.ve["fill-duo"]) },
};
