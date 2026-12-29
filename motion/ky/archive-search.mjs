import { spec, net } from "./_dung.mjs";
import { nap, hop, than, ghep } from "./archive-bookmark.mjs";
const KINH = "M13 6.25a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 1 0 0 4.5", CAN = "M14.5896 5.5896L16.25 7.25";
const HO = `<path data-part="kinh" fill="#000" d="M13-.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9"/><path data-part="kinh" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round" d="${CAN}"/><path data-part="goc" fill="#000" d="M14-6H24V4H14z"/>`;
// Kính lia một vòng bầu dục nghiêng: xuống sát mép khay bên phải, quét vào giữa lòng hộp, rồi lên bên trái về chỗ nghỉ. Nửa về hẹp hơn để không chạm đầu nét nắp.
// Vào lòng hộp thì cán gạt ngang ra ngoài miệng hộp nên không chạm khay.
const [T0, T1, N, DX, DY, DI, VE] = [150, 575, 24, -2.5, 2.9, 0.6, 0.55], L = Math.hypot(DX, DY), n2 = (v) => +v.toFixed(3);
const vong = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.4 * u + 0.6 * u * u * (3 - 2 * u), g = 2 * Math.PI * e, h = (1 - Math.cos(g)) / 2, w = (g < Math.PI ? DI : VE) * Math.sin(g); return { t: Math.round(T0 + (T1 - T0) * u), x: DX * h + (DY / L) * w, y: DY * h - (DX / L) * w }; });
const moc = (f) => vong.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v))}`).join(", ");
const di = { tx: `${moc((v) => v.x)}, 690G .1, 820G 0`, ty: `${moc((v) => v.y)}, 690O -.2, 820G 0` };
export default {
  y: "Kính lúp thọc xuống miệng hộp làm khay lún và nắp hé ra, lia một vòng trong lòng hộp để tìm rồi vòng lên về chỗ",
  spec: spec(900, {
    kinh: { o: "13 4", ...di, r: "140O 8, 300S -52, 375G -46, 575G 5, 700G -2, 820G 0", s: "150O .88, 275G .96, 385O 1.05, 440G 1.03, 575G .97, 700G 1" },
    goc: { o: "13 4", ...di }, // tấm nắp Fill Duo: góc phải phía trên kính luôn khuyết, không sót mảnh vụn
    ...hop(275, { lun: 1.6, giu: 110 }),
  }, { tron: true }),
  ve: ghep(than(nap(7.9016), HO), (c) => net("kinh", KINH, c) + net("kinh", CAN, c)),
};
