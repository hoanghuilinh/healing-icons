import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// ---- Ô mật khẩu dùng chung cho họ input-password-* ----
const tron = (x) => `M${x} 10.6667a1.3333 1.3333 0 1 0 0 2.6667a1.3333 1.3333 0 1 0 0-2.6667`;
/** Ô ở bốn style, chưa có dấu. y, x: nét viền dừng ở đâu bên phải, ở đáy; cham, chamD: tâm ngang các chấm (chamD: bản Fill Duo); nen, ho: chuỗi hình đen khoét nền nhạt của outline-duo, fill-duo.
 * Bộ phận: khung (cả ô), c1, c2... (các chấm), d1, d2... (chấm của Fill Duo khi lệch chỗ); tất cả đi theo khung. */
export const oNhap = ({ y, x, cham = [7.3333, 12], chamD = cham, nen = "", ho = "" }) => {
  const vien = net("khung", `M21.6667 ${y}V9C21.6667 7.528 20.4733 6.3333 19 6.3333H5C3.5267 6.3333 2.3333 7.528 2.3333 9V15C2.3333 16.472 3.5267 17.6667 5 17.6667H${x}`), ch = cham.map((c, i) => mang(`c${i + 1}`, tron(c))).join("");
  return {
    outline: vien + ch,
    "outline-duo": khoet(nen, mang("khung", "M5.3333 6.6667h13.3333a2.6667 2.6667 0 0 1 2.6667 2.6667v5.3333a2.6667 2.6667 0 0 1-2.6667 2.6667H5.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V9.3333a2.6667 2.6667 0 0 1 2.6667-2.6667z", 2, 'opacity=".3"'), "n") + vien + ch,
    fill: vien + ch,
    "fill-duo": khoet(ho, mang("khung", "M5 5.3333h14A3.6667 3.6667 0 0 1 22.6667 9v6A3.6667 3.6667 0 0 1 19 18.6667H5A3.6667 3.6667 0 0 1 1.3333 15v-6A3.6667 3.6667 0 0 1 5 5.3333z", 2, 'opacity=".4"'), "o") + chamD.map((c, i) => mang(chamD === cham ? `c${i + 1}` : `d${i + 1}`, tron(c))).join(""),
  };
};
/** Các chấm nảy lần lượt như đang gõ (chấm i bật lúc tu + i * tre), rồi theo quán tính khi ô bị hích: them(i) trả về { tx, ty } là chuỗi mốc nối tiếp. */
export const goCham = (cham, { tu = 0, tre = 85, cao = 2.1333, ten = "c", them = () => ({}) } = {}) => Object.fromEntries(cham.map((c, i) => {
  const a = tu + i * tre, { tx, ty } = them(i);
  return [`${ten}${i + 1}`, { o: `${c} 13.3333`, up: "khung", ty: `${a}L 0, ${a + 95}O -${cao}, ${a + 190}F 0${ty ? ", " + ty : ""}`, sy: `${a + 185}L 1, ${a + 225}O .88, ${a + 330}G 1`, sx: `${a + 185}L 1, ${a + 225}O 1.08, ${a + 330}G 1`, ...(tx ? { tx } : {}) }];
}));

const TAM = "M20.6665 21.6667H21.2439C22.2945 21.6667 22.9332 20.508 22.3705 19.62L18.4599 13.4453C17.9359 12.6186 16.7305 12.6186 16.2065 13.4453L12.2959 19.62C11.7333 20.508 12.3719 21.6667 13.4225 21.6667H13.9999", THAN = "M17.3333 17V19.6667", CHAM = "M17.3333 23.3333a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M23.2147 19.084L19.3053 12.9093C18.8747 12.2307 18.1387 11.824 17.3333 11.824C16.528 11.824 15.792 12.2307 15.3613 12.9093L11.4507 19.084C10.996 19.8027 10.968 20.712 11.3773 21.4573C11.7867 22.2027 12.5707 22.6653 13.4213 22.6653H21.2427C22.0933 22.6653 22.8773 22.2027 23.2867 21.4573C23.696 20.712 23.6693 19.8027 23.2147 19.084Z", THANT = "M17.3333 15V17.3333", CHAMT = "M17.3333 21.3333a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const DUR = 900, T = 335, CHAN = 4.9333, Y = 11.0673, X = 8.8149;
const NGHIENG = track("r", `150O 4, 225L 4, ${T}F 0, ${T + 110}O -10, 595S 4, 725S -1.3, 835S 0`, DUR), LUI = track("tx", `150O .1333, 225L .1333, ${T}F 0, ${T + 110}O -.2667, 595S 0`, DUR);
const bien = khung(DUR, "17.3333 22.6667", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: -CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; });
// dich: chấm của Fill Duo ngồi sát khoảng hở hơn nên trôi về ít hơn. Ô bị hất sang trái: chấm gần biển bị xô trước, chấm xa tới sau, rồi cả hai trôi quá về bên phải.
const xo = (i, dich = 0) => ({ tx: i ? `${T}L 0, ${T + 70}O -.4, ${T + 170}G ${0.1333 - dich}, ${T + 280}G ${-dich}, ${T + 420}G 0` : `${T}L 0, ${T + 50}O .4, ${T + 150}G -.3333, ${T + 280}G .5333, ${T + 420}G 0` });
export default {
  y: "Hai chấm nảy lần lượt như đang gõ, biển tam giác nghiêng lấy đà, dấu than gõ mạnh xuống, biển ngả húc vào ô, ô mật khẩu văng ngang sang trái rồi lắc về như báo sai, hai chấm xô nhau theo quán tính",
  spec: spec(DUR, {
    khung: { o: "2.3333 6.3333", tx: `${T}L 0, ${T + 95}O -1.0667, ${T + 115}L -1.0667, ${T + 255}S .8, ${T + 400}G 0`, r: `${T}L 0, ${T + 95}O -2.2, ${T + 115}L -2.2, ${T + 255}S .6, ${T + 400}G 0` },
    ...goCham([7.3333, 12], { tu: 5, tre: 90, them: xo }),
    ...goCham([6, 10.6667], { tu: 5, tre: 90, them: (i) => xo(i, 0.4667), ten: "d" }),
    dau: bien,
    // Thân dấu than rút cao hơn chấm, để khe giữa hai phần không hẹp lại lúc lấy đà.
    ...Object.fromEntries([["than2", -0.96], ["cham2", -0.6667]].map(([n, y]) => [n, { o: "17.3333 22.6667", up: "dau", ty: `150O ${y}, 225L ${y}, ${T}F 0`, s: `150O .88, 225L .88, ${T}F 1` }])),
  }, { tron: true }),
  ve: (() => {
    const o = oNhap({ y: Y, x: X, chamD: [6, 10.6667], nen: den("dau", TAM + "Z"), ho: den("dau", TAMT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"') });
    const net3 = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("cham2", CHAM, c), dac = (c) => khoet(netDen("than2", THANT) + den("cham2", CHAMT), mang("dau", TAMT, c), "t");
    return { outline: o.outline + net3(2), "outline-duo": o["outline-duo"] + net3(1), fill: o.fill + dac(2), "fill-duo": o["fill-duo"] + dac(1) };
  })(),
};
