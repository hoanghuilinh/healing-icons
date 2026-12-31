import { spec, net, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { giay, veBanDo } from "./map-check.mjs";
const CONG = "M19.6667 16.3333V23M23 19.6667H16.3333";
export const PHAI = 12.8776, DAY = 12.3819;
const DUR = 880;
// Chỗ khuyết chính là khoảng hở đi theo dấu (bộ phận lo), tờ giấy chỉ giữ phần góc dưới phải vốn trống, nên lúc dấu nhích đi mép khuyết vẫn trơn.
// Đáy và mép phải tờ giấy rút theo hai đầu nét hở (bộ phận bj, bk của giay), để không thò mẩu nhọn cạnh dấu cộng. Mép rút đi sát mép khuyết của từng bản, lúc nghỉ không cắt thêm gì.
const HO = netDen("lo", CONG, 6), RUT = den("bj", "M13.4019 40V18.8381L15.3819 16.8381H30V40Z"), RUTT = den("bj", "M13.53 40V20.65A2.97 2.97 0 0 1 16.3333 16.7H30V40Z") + den("bk", "M16.7033 16.3333A2.963 2.963 0 0 1 22.63 16.3333H30V30H16.7033Z");
const ve = veBanDo({ phai: PHAI, day: DAY, nep: 20, ho: HO + RUT, hoT: HO + RUTT, khuyet: "M16.3333 30V19.6667H19.6667V16.6667H30V30Z" }, (c) => net("dau", CONG, c));
// Nếp gấp ở đây lật hẳn sang chiều ngược lại, nên lưỡi chui dưới tấm kế bên phải thon hơn mặc định, không thì lòi ra ngoài mép.
const THON = [["V17.55L9.9 17.6V5L", "V17.55L9.9 15.6V5.9L"], ["V18.6L9.9 18.65V4L", "V18.6L9.9 16.6V5L"], ["V6.4L17.2 7.4V", "V6.4L17.2 9V"], ["V5.4L17.2 6.4V", "V5.4L17.2 8V"]];
/** Nửa cung ở nếp chỉ hợp khi nếp còn nguyên chiều: từ lúc nếp phẳng (hai nếp ngược nhau 2,56) trở đi thì tắt, hai đoạn mép đầu tròn tự gối lên nhau. */
export const tatCung = (g, dur) => ({ ...g, ...Object.fromEntries(["bl1", "br1", "bl2", "br2"].map((k) => {
  const so = (b) => g[b].ty.split(", ").map((m) => m.split("L ").map(Number)), sau = so("bl2"), lat = so("bl1").map(([t, v], i) => [t, v - sau[i][1] > 2.3 ? 0 : 1]);
  const doi = lat.filter(([, v], i) => i && v !== lat[i - 1][1]).flatMap(([t, v]) => [`${t - 1}L ${1 - v}`, `${t}L ${v}`]);
  return [k, { ...g[k], op: `0L 1, ${doi.join(", ")}, ${dur - 1.2}L 1, ${dur - 0.6}L 0` }];
})) });
/** Dấu cộng và khoảng hở của nó: khoảng hở đi cùng dấu nhưng không co nhỏ lại, để tờ giấy không mọc thêm lúc dấu lấy đà. */
export const congXoay = (k, no) => { const dau = { o: "19.6667 19.6667", deu: 90, ...k }; return { dau, lo: { ...dau, s: no } }; };
export default {
  y: "Dấu cộng vặn ngược thu nhỏ lấy đà rồi bật to xoay một phần tư vòng, các nếp gấp của tờ bản đồ bị bẻ bật ngược chiều, chỗ lồi thành lõm, rồi bật về nếp cũ",
  spec: spec(DUR, {
    ...tatCung(giay(DUR, { cham: 255, sau: -1.42, gap: -0.02, tre: 18, phai: PHAI, day: DAY, nhip: [[140, "O", 1], [185, "L", 1], [350, "G", -0.16], [470, "G", 0]], rut: { day: "200L 0, 330O 1.5, 460L 1.5, 640G 0", phai: "200L 0, 330O .8, 460L .8, 640G 0" } }), DUR),
    // Dấu sát mép 24: lúc động giữ lùi vào 0,16.
    ...congXoay({ r: "140O -30, 195L -30, 420S 98, 570G 88, 720G 90", s: "140O .82, 195L .82, 400O 1.16, 450L 1.16, 590G .96, 730G 1", tx: "2L -.16, 140G -.16, 390O -1.15, 450L -1.15, 600G -.16, 878L -.16, 879L 0", ty: "2L -.16, 140G -.16, 390O -1.15, 450L -1.15, 600G -.16, 878L -.16, 879L 0" }, "195L 1, 400O 1.12, 450L 1.12, 590G 1"),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([s, h]) => [s, THON.reduce((a, [cu, moi]) => a.replaceAll(cu, moi), h)])),
};
