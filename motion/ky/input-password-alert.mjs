import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// ---- Ô mật khẩu dùng chung cho họ input-password-* ----
const tron = (x) => `M${x} 8a1 1 0 1 0 0 2a1 1 0 1 0 0-2`;
/** Ô ở bốn style, chưa có dấu. y, x: nét viền dừng ở đâu bên phải, ở đáy; cham, chamD: tâm ngang các chấm (chamD: bản Fill Duo); nen, ho: chuỗi hình đen khoét nền nhạt của outline-duo, fill-duo.
 * Bộ phận: khung (cả ô), c1, c2... (các chấm), d1, d2... (chấm của Fill Duo khi lệch chỗ); tất cả đi theo khung. */
export const oNhap = ({ y, x, cham = [5.5, 9], chamD = cham, nen = "", ho = "" }) => {
  const vien = net("khung", `M16.25 ${y}V6.75C16.25 5.646 15.355 4.75 14.25 4.75H3.75C2.645 4.75 1.75 5.646 1.75 6.75V11.25C1.75 12.354 2.645 13.25 3.75 13.25H${x}`), ch = cham.map((c, i) => mang(`c${i + 1}`, tron(c))).join("");
  return {
    outline: vien + ch,
    "outline-duo": khoet(nen, mang("khung", "M4 5h10a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", 2, 'opacity=".3"'), "n") + vien + ch,
    fill: vien + ch,
    "fill-duo": khoet(ho, mang("khung", "M3.75 4h10.5A2.75 2.75 0 0 1 17 6.75v4.5A2.75 2.75 0 0 1 14.25 14H3.75A2.75 2.75 0 0 1 1 11.25v-4.5A2.75 2.75 0 0 1 3.75 4z", 2, 'opacity=".4"'), "o") + chamD.map((c, i) => mang(chamD === cham ? `c${i + 1}` : `d${i + 1}`, tron(c))).join(""),
  };
};
/** Các chấm nảy lần lượt như đang gõ (chấm i bật lúc tu + i * tre), rồi theo quán tính khi ô bị hích: them(i) trả về { tx, ty } là chuỗi mốc nối tiếp. */
export const goCham = (cham, { tu = 0, tre = 85, cao = 1.6, ten = "c", them = () => ({}) } = {}) => Object.fromEntries(cham.map((c, i) => {
  const a = tu + i * tre, { tx, ty } = them(i);
  return [`${ten}${i + 1}`, { o: `${c} 10`, up: "khung", ty: `${a}L 0, ${a + 95}O -${cao}, ${a + 190}F 0${ty ? ", " + ty : ""}`, sy: `${a + 185}L 1, ${a + 225}O .88, ${a + 330}G 1`, sx: `${a + 185}L 1, ${a + 225}O 1.08, ${a + 330}G 1`, ...(tx ? { tx } : {}) }];
}));

const TAM = "M15.4999 16.25H15.9329C16.7209 16.25 17.1999 15.381 16.7779 14.715L13.8449 10.084C13.4519 9.46396 12.5479 9.46396 12.1549 10.084L9.22195 14.715C8.79995 15.381 9.27895 16.25 10.0669 16.25H10.4999", THAN = "M13 12.75V14.75", CHAM = "M13 17.5a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M17.411 14.313L14.479 9.682C14.156 9.173 13.604 8.868 13 8.868C12.396 8.868 11.844 9.173 11.521 9.682L8.588 14.313C8.247 14.852 8.226 15.534 8.533 16.093C8.84 16.652 9.428 16.999 10.066 16.999H15.932C16.57 16.999 17.158 16.652 17.465 16.093C17.772 15.534 17.752 14.852 17.411 14.313Z", THANT = "M13 11.25V13", CHAMT = "M13 16a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const DUR = 900, T = 335, CHAN = 3.7, Y = 8.30048, X = 6.61121;
const NGHIENG = track("r", `150O 4, 225L 4, ${T}F 0, ${T + 110}O -10, 595S 4, 725S -1.3, 835S 0`, DUR), LUI = track("tx", `150O .1, 225L .1, ${T}F 0, ${T + 110}O -.2, 595S 0`, DUR);
const bien = khung(DUR, "13 17", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: -CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; });
// dich: chấm của Fill Duo ngồi sát khoảng hở hơn nên trôi về ít hơn. Ô bị hất sang trái: chấm gần biển bị xô trước, chấm xa tới sau, rồi cả hai trôi quá về bên phải.
const xo = (i, dich = 0) => ({ tx: i ? `${T}L 0, ${T + 70}O -.3, ${T + 170}G ${0.1 - dich}, ${T + 280}G ${-dich}, ${T + 420}G 0` : `${T}L 0, ${T + 50}O .3, ${T + 150}G -.25, ${T + 280}G .4, ${T + 420}G 0` });
export default {
  y: "Hai chấm nảy lần lượt như đang gõ, biển tam giác nghiêng lấy đà, dấu than gõ mạnh xuống, biển ngả húc vào ô, ô mật khẩu văng ngang sang trái rồi lắc về như báo sai, hai chấm xô nhau theo quán tính",
  spec: spec(DUR, {
    khung: { o: "1.75 4.75", tx: `${T}L 0, ${T + 95}O -.8, ${T + 115}L -.8, ${T + 255}S .6, ${T + 400}G 0`, r: `${T}L 0, ${T + 95}O -2.2, ${T + 115}L -2.2, ${T + 255}S .6, ${T + 400}G 0` },
    ...goCham([5.5, 9], { tu: 5, tre: 90, them: xo }),
    ...goCham([4.5, 8], { tu: 5, tre: 90, them: (i) => xo(i, 0.35), ten: "d" }),
    dau: bien,
    // Thân dấu than rút cao hơn chấm, để khe giữa hai phần không hẹp lại lúc lấy đà.
    ...Object.fromEntries([["than2", -0.72], ["cham2", -0.5]].map(([n, y]) => [n, { o: "13 17", up: "dau", ty: `150O ${y}, 225L ${y}, ${T}F 0`, s: `150O .88, 225L .88, ${T}F 1` }])),
  }, { tron: true }),
  ve: (() => {
    const o = oNhap({ y: Y, x: X, chamD: [4.5, 8], nen: den("dau", TAM + "Z"), ho: den("dau", TAMT, 'stroke="#000" stroke-width="3" stroke-linejoin="round"') });
    const net3 = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("cham2", CHAM, c), dac = (c) => khoet(netDen("than2", THANT) + den("cham2", CHAMT), mang("dau", TAMT, c), "t");
    return { outline: o.outline + net3(2), "outline-duo": o["outline-duo"] + net3(1), fill: o.fill + dac(2), "fill-duo": o["fill-duo"] + dac(1) };
  })(),
};
