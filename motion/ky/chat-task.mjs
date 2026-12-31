import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { BONG, KHOI } from "./chat-info.mjs";
const NHAC = "M7.6667 15.6667L11 12.3333L7.6667 9", GACH = "M13 15.6667H16.3333";
/** Dấu nhắc >_ ở bốn style, dùng lại được cho icon có cùng dấu (task-2 cùng toạ độ). Gạch dưới dài ra bằng ba đoạn chồng nhau trượt khỏi nhau (gach, gach2, gach3), nên hai đầu luôn tròn.
 * veNhac(màu): nét; hoNhac(): lỗ khoét cho kiểu Fill. */
export const veNhac = (c = 1) => net("gach", GACH, c) + net("gach2", GACH, c, AN) + net("gach3", GACH, c, AN) + net("nhac", NHAC, c);
export const hoNhac = () => netDen("gach", GACH) + netDen("gach2", GACH, 2, AN) + netDen("gach3", GACH, 2, AN) + netDen("nhac", NHAC);
/** Con trỏ nháy theo nhay = [[tắt, bật], ...], từ lúc tach thì đoạn 2 và 3 tách ra. keo: các mốc [lúc, đường cong, phần kéo dài 0 đến 1]; xa: đầu trái chạy xa mấy đơn vị (tối đa 9); phai, ha: cả gạch dịch sang phải, xuống. */
export const conTro = (dur, { nhay, tach, keo, xa, phai = 0, ha = 0, up = "bong" }) => {
  const m = (h, g = 0) => keo.map(([t, e, v]) => `${t}${e} ${+(h * v + g * v).toFixed(3)}`).join(", "), ty = m(ha), het = Math.min(dur - 3, keo.at(-1)[0] + 2);
  const op = `0L 1, ${nhay.flatMap(([a, b]) => [`${a}L 1`, `${a + 1}L 0`, `${b}L 0`, `${b + 1}L 1`]).join(", ")}`, hien = `0L 0, ${tach}L 0, ${tach + 1}L 1, ${het}L 1, ${het + 1}L 0`;
  return {
    gach: { o: "14.6667 15.6667", up, op, tx: m(0, phai), ty },
    gach2: { o: "14.6667 15.6667", up, op: hien, tx: m(-xa / 2, phai / 2), ty },
    gach3: { o: "14.6667 15.6667", up, op: hien, tx: m(-xa), ty },
  };
};
export default {
  y: "Con trỏ nháy hai nhịp trong lúc dấu nhắc lùi lại, rồi dấu nhắc giật lên một dòng, con trỏ dài gấp đôi thành dòng lệnh vừa gõ, bong bóng chúi về trước theo cú giật, dòng thu về và dấu nhắc rơi lại chỗ cũ",
  spec: spec(840, {
    bong: { o: "12 12", r: "205L 0, 340O 8, 470G 7, 625G -2.5, 735G .6, 820G 0", tx: "205L 0, 340O .9, 470G .9, 625G -.2, 735G 0" },
    nhac: { o: "9.3333 12.3333", up: "bong", tx: "180S -1, 205L -1, 345O .4, 470G .4, 615G -.2, 755G 0", ty: "205L 0, 345O -2.3, 470G -2.3, 615F .5, 755G 0" },
    ...conTro(840, { nhay: [[15, 70], [125, 180]], tach: 200, keo: [[230, "L", 0], [395, "O", 1], [475, "G", 1], [635, "G", -0.04], [765, "G", 0]], xa: 2.7, phai: 0.7, ha: 0.4 }),
  }, { tron: true }),
  ve: {
    outline: veNhac(2) + net("bong", BONG),
    "outline-duo": mang("bong", BONG, 2, 'opacity=".3"') + veNhac() + net("bong", BONG),
    fill: khoet(hoNhac(), mang("bong", KHOI)),
    "fill-duo": mang("bong", KHOI, 2, 'opacity=".4"') + veNhac(),
  },
};
