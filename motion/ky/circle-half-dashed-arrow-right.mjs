import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { NGHI, CHAY, ten, tuyen } from "./arrows-opposite-direction-x.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
const R = 9.6667, RAD = Math.PI / 180, P = (g) => `${+(12 + R * Math.cos(g * RAD)).toFixed(4)} ${+(12 + R * Math.sin(g * RAD)).toFixed(4)}`;
// Tám đoạn đứt cách nhau 45 độ: bốn đoạn bên trái có sẵn ở hình gốc, bốn đoạn còn lại nấp dưới nửa vòng liền, chỉ hiện khi ló ra khỏi đầu cung.
const TAM = [112.4, 157.7, 202.3, 247.6, 292.5, 337.5, 22.5, 67.5], NUA = 11.3, MEP = 78.6;
export const A = ten("a", [16.3333, 12], [7.6667, 12], [[13, 8.6667], [13, 15.3333]], { them: 3, xoe: true });
/** quay: góc của dãy nét đứt (dưới 15 độ mỗi khung); ten: như ten(...).di; cung: nửa vòng liền dạt sang phải;
 *  theo: [a, b] đoạn đứt đầu tiên dạt theo cung tới a rồi nhả dần tới b (ms), để mối nối không lộ gai.
 *  Chỗ dừng của quay nên lệch 18 đến 27 độ so với bội số 45: trùng bội số thì y hệt hình nghỉ, khoảng khác thì nét đứt chạm nửa chừng đầu cung. */
export const nhaChot = (dur, { quay, ten: t, cung, theo }) => {
  const C = doc("x", cung, dur), Q = doc("r", quay, dur), dut = {};
  TAM.forEach((g, i) => {
    // Đoạn nấp dưới cung liền thì dạt theo cung. Nằm trọn dưới cung liền thì tắt, để mép cung không đậm lên.
    const lo = (x) => { const a = Math.abs(((g + Q(x) + 540) % 360) - 180); return a > MEP - NUA + 0.35; };
    let op = `0L 0, 1L ${lo(1) ? 1 : 0}`, cu = lo(1);
    for (let x = 2; x < dur - 3; x++) if (lo(x) !== cu) { op += `, ${x}L ${cu ? 1 : 0}, ${x + 1}L ${cu ? 0 : 1}`; cu = !cu; x++; }
    dut[`d${i}`] = { o: "12 12", r: quay, ...(i > 3 ? { tx: cung } : !i && theo ? { tx: ghi((x) => C(x) * (1 - Math.min(1, Math.max(0, (x - theo[0]) / (theo[1] - theo[0])))), dur) } : {}), op: `${op}, ${dur - 2}L ${cu ? 1 : 0}, ${dur - 1}L 0` };
  });
  return spec(dur, { ...NGHI(dur), ...dut, cl: { o: "12 12", tx: cung, ...CHAY(dur) }, vg: { o: "12 12", tx: tuyen(cung, 0.5), sx: tuyen(cung, 1 / 19.3333, 1) }, ...A.di(dur, t) }, { tron: true });
};
const CUNG = "M13.913 2.523c4.423.888 7.754 4.793 7.754 9.477s-3.332 8.59-7.756 9.477", DUT = "M6.65 3.948a9.6 9.6 0 0 1 3.482-1.433M2.505 10.175A9.6 9.6 0 0 1 3.96 6.632M6.65 20.052a9.6 9.6 0 0 0 3.482 1.433M2.505 13.825a9.6 9.6 0 0 0 1.455 3.543";
const TEN = ["M13 8.6667 16.3333 12 13 15.3333", "M16.3333 12H7.6667"];
const DIA = "M2.3333 12a9.6667 9.6667 0 1 0 19.3333 0a9.6667 9.6667 0 1 0 -19.3333 0Z";
const TENTO = "m17.0404 11.2929-3.3333-3.3333c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l1.6263 1.6263h-6.2527c-.5521 0-1 .4479-1 1s.4479 1 1 1h6.2527l-1.6263 1.6263c-.3907.3907-.3907 1.0235 0 1.414.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l3.3333-3.3333c.3907-.3907.3907-1.0235 0-1.414Z";
const VONGTO = "m6.6511 4.9479c-.3243 0-.6407-.1563-.8333-.4453-.306-.4596-.1823-1.0807.2773-1.3867 1.1732-.7819 2.4675-1.3144 3.8451-1.5827.5416-.1048 1.0677.248 1.1732.7911.1055.5423-.2487 1.0671-.7904 1.1725-1.1172.2168-2.1667.6491-3.1185 1.2832-.1705.1139-.3633.168-.5533.168ZM2.5065 11.1745c-.0625 0-.1263-.0059-.1901-.0176-.5416-.1041-.8972-.6283-.7929-1.1705.2683-1.4043.8085-2.72 1.6055-3.9101.306-.4584.9257-.5827 1.3867-.2753.4596.3073.582.9284.2748 1.3873-.6459.9668-1.0847 2.0345-1.3033 3.1745-.0912.4792-.5104.8119-.9805.8119ZM10.1328 22.4851c-.0639 0-.1276-.0059-.1927-.0183-1.3776-.2683-2.6719-.8008-3.8451-1.5827-.4596-.306-.5833-.9271-.2773-1.3867.306-.4589.9257-.5853 1.3867-.2773.9519.6341 2.0013 1.0664 3.1185 1.2832.5416.1055.8959.6303.7904 1.1725-.0924.4779-.5117.8092-.9805.8092ZM3.9609 18.3679c-.3229 0-.6393-.1556-.832-.444-.7969-1.1901-1.3372-2.5059-1.6055-3.9101-.1041-.5423.2513-1.0664.7929-1.1705.5443-.0989 1.0677.2513 1.1705.7943.2188 1.14.6576 2.2077 1.3033 3.1745.3073.4589.1849 1.0801-.2748 1.3873-.1705.1139-.3645.1687-.5547.1687ZM13.9088 22.4772c-.4661 0-.8841-.3281-.9792-.8033-.1081-.5416.2421-1.0684.7839-1.1771 4.0287-.8073 6.9531-4.3808 6.9531-8.4968s-2.9232-7.6881-6.9505-8.4968c-.5416-.1087-.8919-.6361-.7839-1.1771.1081-.5416.6328-.8919 1.1771-.7839 4.9584.9955 8.5573 5.3939 8.5573 10.4577s-3.6003 9.4636-8.5599 10.4577c-.0664.0131-.1328.0195-.1979.0195Z";
// Bốn đoạn có sẵn dùng đúng path gốc, theo thứ tự của TAM.
const GOC = [2, 3, 1, 0].map((i) => DUT.split("M").filter(Boolean)[i]).map((d) => `M${d}`);
const dong = (c) => TAM.map((g, i) => net(`d${i}`, GOC[i] ?? `M${P(g - NUA)}A${R} ${R} 0 0 1 ${P(g + NUA)}`, c, AN)).join("") + net("cl", CUNG, c, AN);
const vong = net("yen", DUT + CUNG) + dong(1), ten4 = (c) => TEN.map((d) => net("yen", d, c)).join("") + A.net(c);
export default {
  y: "Như lên dây cót: nét đứt nhảy ngược từng nấc quanh vòng, mỗi lần khựng lệch hẳn chỗ cũ, kéo mũi tên lùi thêm một khấc, rồi chốt bật, nét đứt chạy ù xuôi về chui dưới nửa vòng liền, tên phóng tới hích nó dạt sang phải",
  spec: nhaChot(920, {
    quay: "110S -25, 132L -25, 258S -67, 272L -67, 470S 5, 680S -1, 820G 0",
    ten: {
      mui: "110S -1.5, 132L -1.5, 245S -3.2, 285L -3.2, 440S 2.6, 480L 2.6, 690S -.35, 840G 0",
      duoi: "110S -1.2, 132L -1.2, 245S -2.5, 285L -2.5, 460S 2.1, 480L 2.1, 690S -.35, 840G 0",
      xoe: "110S 0, 132L 0, 245S 5, 285L 5, 440S -6, 480L 4, 690S 0, 840G 0",
    },
    cung: "395L 0, 500S 1.15, 690S -.2, 840G 0",
  }),
  ve: {
    outline: vong + ten4(2),
    "outline-duo": mang("vg", DIA, 2, 'opacity=".3"') + vong + ten4(1),
    fill: mang("yen", VONGTO) + dong(1) + mang("yen", TENTO, 2) + A.net(2),
    "fill-duo": mo(0.4, mang("yen", VONGTO, 2) + dong(2)) + mang("yen", TENTO) + A.net(1),
  },
};
