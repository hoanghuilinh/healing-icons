import { spec, track, net, mang, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { mauDuong, theo } from "./chats.mjs";
import { BUT } from "./circle-compose-2.mjs";
import { oNe, veO, O_DAC, motLan } from "./compose.mjs";
const YEN = "M20.3333 12.3229V17.6667C20.3333 19.14 19.14 20.3333 17.6667 20.3333H6.3333C4.86 20.3333 3.6667 19.14 3.6667 17.6667V6.3333C3.6667 4.86 4.86 3.6667 6.3333 3.6667H11.6771";
const YENF = "M6.3333 4.6667C5.4123 4.6667 4.6667 5.4123 4.6667 6.3333V17.6667C4.6667 18.5877 5.4123 19.3333 6.3333 19.3333H17.6667C18.5877 19.3333 19.3333 18.5877 19.3333 17.6667V12.3229C19.3333 11.7707 19.7811 11.3229 20.3333 11.3229C20.8856 11.3229 21.3333 11.7707 21.3333 12.3229V17.6667C21.3333 19.6923 19.6923 21.3333 17.6667 21.3333H6.3333C4.3077 21.3333 2.6667 19.6923 2.6667 17.6667V6.3333C2.6667 4.3077 4.3077 2.6667 6.3333 2.6667H11.6771C12.2294 2.6667 12.6771 3.1144 12.6771 3.6667C12.6771 4.2189 12.2294 4.6667 11.6771 4.6667H6.3333Z";
const BUTF = "M21.7495 2.2505C20.7855 1.2865 19.1041 1.2865 18.1401 2.2505L10.615 9.7756C9.7537 10.637 9.4457 12.5196 9.3403 13.5636C9.311 13.8623 9.4163 14.1596 9.6283 14.3716C9.8177 14.5609 10.071 14.6649 10.335 14.6649C10.3683 14.6649 10.403 14.6636 10.435 14.6596C11.4803 14.5529 13.3616 14.2476 14.2243 13.3849L21.7508 5.8585C22.7428 4.8638 22.7415 3.2465 21.7495 2.2505Z";
const BUTD = "M17.7409 2.1782C18.8675 1.0517 20.6953 1.0517 21.8219 2.1782C22.9484 3.3047 22.9484 5.1326 21.8219 6.2591L13.4885 14.5924C13.1021 14.9788 12.5917 15.2293 12.1379 15.3989C11.6681 15.5745 11.1665 15.6968 10.7221 15.7825C10.2742 15.8689 9.862 15.9224 9.5629 15.9544C9.4126 15.9705 9.2892 15.9813 9.2019 15.9881C8.8662 16.0147 8.5414 15.9556 8.2929 15.7071C8.0438 15.458 7.9854 15.1341 8.0119 14.7981C8.0187 14.7108 8.0296 14.5873 8.0456 14.4372C8.0776 14.138 8.1311 13.7259 8.2175 13.2779C8.3032 12.8335 8.4255 12.3319 8.6011 11.8621C8.7707 11.4084 9.0212 10.8979 9.4076 10.5116L17.7409 2.1782Z";
/** Hai chữ trong ô: [đầu, cuối] theo x, cùng độ cao Y. */
const CHU = [[7.3, 10.7], [13, 16.5]], Y = 16.7, LUI = 0.6, DUOI = 3;
const muc = CHU.map(([a, b]) => `M${a} ${Y}H${b}v1v-2`);
/** Viết hai chữ: bút đáp xuống, đẩy một nét, nhấc nhảy sang, đẩy nét nữa, rồi bay về; mỗi nét mọc đúng dưới ngòi và rút về theo tay lúc bút bay về.
 * T: [lấy đà, đáp, hết chữ 1, đáp lại, hết chữ 2, bay về quá chỗ, về hẳn]; nhay: nhảy cao mấy đơn vị; len: nhấc lên lúc rời chữ 2; goc: góc bút ở [lấy đà, đầu 1, cuối 1, đầu 2, cuối 2]; da: [x, y] lấy đà. */
export const vietHai = (dur, { T: [a, b, c, d, e, f, g], nhay, len = 1.4, goc, da, ve = [0.5, -0.4], cd = 0.88, khe = 1.2, o }) => {
  const [[p, q], [r, s]] = CHU;
  const tay = ([nx, ny], s0) => ({
    o: `${nx} ${ny}`,
    tx: `${a}S ${da[0]}, ${b}G ${p - nx}, ${c}S ${q - nx}, ${d}S ${r - nx}, ${e}S ${s - nx}, ${e + 25}L ${s - nx}, ${f}G ${-ve[0]}, ${g}G 0`,
    ty: `${a}S ${da[1]}, ${b}F ${Y - ny}, ${c}L ${Y - ny}, ${(c + d) / 2}O ${Y - ny - nhay}, ${d}F ${Y - ny}, ${e + 25}L ${Y - ny}, ${e + 95}S ${+(Y - ny - len).toFixed(3)}, ${f}G ${ve[1]}, ${g}G 0`,
    r: `${a}S ${goc[0]}, ${b}G ${goc[1]}, ${c}S ${goc[2]}, ${d}S ${goc[3]}, ${e}S ${goc[4]}, ${e + 30}L ${goc[4]}, ${f - 15}G 1.5, ${g}G 0`,
    ...(s0 < 1 ? { s: `${a}L 1, ${b}G ${s0}, ${e + 100}L ${s0}, ${f}G 1` } : {}),
  });
  const but = tay([10.3333, 13.6667], 1), butd = tay([8.6, 15.4], cd), X = track("tx", but.tx, dur), B = theo(dur, but), P = mauDuong(BUT, 0.5);
  const net1 = (i, t0, t1, ru, rut = 95) => { const [m, n] = CHU[i], L = n - m + DUOI; return { ...khung(dur, `${m} ${Y}`, undefined, (t) => { const x = tai(X, Math.min(Math.max(t, t0), t1)) + 10.3333, dai = Math.max(0, x - m - LUI), k = Math.min(1, Math.max(0, (t - ru) / rut)); return { d: Math.min(0.995, 1 - (dai * (1 - k * k * (3 - 2 * k))) / L) / 1.01 }; }), op: `${t0 + 25}L 0, ${t0 + 26}L 1, ${ru + rut - 5}L 1, ${ru + rut - 4}L 0` }; };
  return { but, butd, muc1: net1(0, b, c, e + 75), muc2: net1(1, d, e, e + 5, 75), ...oNe(dur, o, motLan((t) => P.map(B(t))), { tren: [11.6771, 3.6667], duoi: [20.3333, 12.3229], khe, hep: [5.5, 5.5], v: 2.4 }) };
};
const veMuc = net("muc1", muc[0], 1, AN) + net("muc2", muc[1], 1, AN);
const DUR = 940;
export default {
  y: "Bút nhấc lên đáp xuống bên trái viết một chữ ngắn, nhảy qua một quãng viết chữ thứ hai, đuôi bút dựng dần lên, ô bập bênh trái rồi phải theo tay tì, bút bay về thì hai chữ rút theo",
  spec: spec(DUR, vietHai(DUR, {
    T: [110, 205, 325, 430, 580, 790, 900], nhay: 1.5, goc: [-3, 3, -5, -9, -29], da: [0.3, -0.5],
    o: { o: "12 21.3333", r: "195L 0, 270O -3, 325L -3, 420S 0, 490O 3, 580L 3, 740G -.6, 860G 0" },
  }), { tron: true }),
  ve: {
    outline: veO(net("yen", YEN)) + veMuc + net("but", BUT, 2),
    "outline-duo": mang("but", BUT, 2, 'opacity=".3"') + veO(net("yen", YEN)) + veMuc + net("but", BUT),
    fill: veO(mang("yen", YENF)) + veMuc + mang("but", BUTF, 2),
    "fill-duo": mang("o", O_DAC, 2, 'opacity=".4"') + veMuc + mang("butd", BUTD),
  },
};
