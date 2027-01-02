import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
// Bút kẻ lề mới từ chân lên: dưới ngòi là lề mới, trên ngòi là lề cũ. Hai lề đều là nét thẳng chỉ dài ngắn và dời, khoang trái có thêm một dải (`dai`) cao theo ngòi.
const BUT = "m17.7279 20.6056 4.2149-4.2149c.5207-.5207.5207-1.3649 0-1.8856l-.7811-.7811c-.5207-.5207-1.3649-.5207-1.8856 0l-4.2149 4.2149-1.0611 3.7279 3.7279-1.0611Z";
const BUTT = "m22.3164 13.4648-.4472-.4472c-.8803-.8815-2.4173-.8821-3.3001-.0007l-4.2148 4.2148c-.1075.1075-.1888.2376-.2383.3808l-1.2279 3.5612c-.1251.362-.0325.7631.2383 1.0332.1908.1908.446.2929.7071.2929.1093 0 .2195-.0176.3261-.0547l3.5612-1.2279c.1432-.0495.2735-.1308.3808-.2383l4.2148-4.2148c.4408-.4408.6836-1.0267.6836-1.6497 0-.6237-.2428-1.2096-.6836-1.6497Z";
// Khoảng hở quanh bút ở Fill Duo, đi theo bút; lúc nghỉ nó trùm đúng góc khuyết của hình gốc.
const HO = "M10.8412 21.3333c.0145-.2737.0645-.5475.1561-.8125l1.2279-3.5599c.1477-.4291.3952-.8236.7148-1.1432l4.2148-4.2148c.7936-.7929 1.9101-1.2468 3.0644-1.2468.8812 0 1.7376.2679 2.4472.7451L24.3 13.8L24.6 16.6L23.6 18.3L18.7 23.2L11.4 25.4L10.7 23.5Z";
const KHUNG = "M21.6667 6.6V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333H10.2208";
const MEP = "M21.6667 6.5V9.5567"; // đầu vách phải, co lên khi đuôi bút quét ngang
const KIN = "M10.2208 20.3333H13L16 20.3333H19C19.5 20.3333 19.97 20.19 20.38 19.95C21.15 19.5 21.6667 18.65 21.6667 17.6667V16.4";
const PHU = "M5 3.6667H8.3333V20.3333H5C3.5283 20.3333 2.3333 19.1384 2.3333 17.6667V6.3333C2.3333 4.8616 3.5283 3.6667 5 3.6667Z", HOP = "M19 2.6667H5C2.9751 2.6667 1.3333 4.3083 1.3333 6.3333V17.6667C1.3333 19.6917 2.975 21.3333 5 21.3333H19C21.0251 21.3333 22.6667 19.6917 22.6667 17.6667V6.3333C22.6667 4.3083 21.0251 2.6667 19 2.6667Z";
// Khối đặc bên trái: Fill nằm lọt dưới viền (không trùng mép ngoài với viền), Fill Duo là hình gốc. Dải nới thêm vát ở phần khuất để hai mép không chồng viền răng cưa.
const TRAI = "M9.3333 2.6667H5C2.9779 2.6667 1.3333 4.3112 1.3333 6.3333V17.6667C1.3333 19.6888 2.9779 21.3333 5 21.3333H9.3333V2.6667Z", LOT = "M5 3.6667H9.3333V20.3333H5C3.5283 20.3333 2.3333 19.1384 2.3333 17.6667V6.3333C2.3333 4.8616 3.5283 3.6667 5 3.6667Z";
const XC = 8.3333, Y1 = 3.6667, Y2 = 20.3333, CAO = Y2 - Y1, NGOI = [14, 21.6667];
/** x: chỗ lề mới; but: mốc bút (tx, ty tính theo ngòi, r quanh ngòi); [ke, xong]: lúc đặt ngòi, lúc lề mới chạm trần; buong: mốc lề mới dời ngang sau khi buông (kết thúc ở XC - x); mep: mốc đầu vách phải co lên (1 là đủ dài); kin: mốc viền mọc bù khi bút đi khỏi góc (1 là chưa mọc). */
export const keLe = (dur, { x, but, ke, xong, buong, mep, kin, ca }) => {
  const N = doc("ty", but.ty, dur), B = doc("tx", buong, dur), rong = x - XC, het = dur - 3;
  // Ngòi dừng dưới trần một chút: đoạn chót chạy nốt trong 66 ms cuối.
  const ngoi = (t) => { const y = NGOI[1] + N(t), e = Math.min(1, Math.max(0, (t - xong + 66) / 66)); return t <= ke ? Y2 : t >= xong ? Y1 : Math.min(Y2, y + (Y1 - y) * e * e * (3 - 2 * e)); };
  const moi = (t) => Math.max(0.002, (Y2 - ngoi(t)) / CAO), cu = (t) => (t >= xong ? 0.002 : Math.min(1, Math.max(0.002, (ngoi(t) - 1.2 - Y1 + 1.2 * Math.max(0, 1 - (Y2 - ngoi(t)) / 1.2)) / CAO)));
  const hien = `0L 0, ${ke - 1}L 0, ${ke}L 1, ${het}L 1, ${het + 1}L 0`, up = "ca";
  const bp = nhe({
    moi: { o: `${x} ${Y2}`, up, tx: ghi(B, dur), sy: ghi(moi, dur) }, cu: { o: `${XC} ${Y1}`, up, sy: ghi((t) => (t >= het ? 1 : cu(t)), dur) },
    dai: { o: `7.5 ${Y2}`, up, sy: ghi(moi, dur), sx: ghi((t) => Math.max(0.002, (0.8333 + rong + B(t)) / (0.8333 + rong)), dur) },
    daid: { o: "6.6 21.3333", up, sy: ghi(moi, dur), sx: ghi((t) => Math.max(0.002, (2.7333 + rong + B(t)) / (2.7333 + rong)), dur) },
  });
  bp.moi.op = bp.dai.op = bp.daid.op = hien; bp.cu.op = `0L 1, ${xong}L 1, ${xong + 1}L 0, ${het}L 0, ${het + 1}L 1`;
  const le = (c) => net("cu", `M${XC} ${Y1}V${Y2}`, c) + net("moi", `M${x} ${Y1}V${Y2}`, c, AN), vien = net("ca", KHUNG) + net("mep", MEP) + net("kin", KIN, 1, AN);
  const x1 = +(x + 1).toFixed(4), khoi = (a, b) => khoet(den("but", BUTT, 'stroke="#000" stroke-width="2" stroke-linejoin="round"'), mang("ca", a) + mang("daid", b, 1, AN), "b");
  return {
    spec: spec(dur, { ca: { o: "12 12", ...ca }, ...bp, mep: { o: "21.6667 6.5", up, sy: mep }, kin: { o: "16 20", up, d: kin, op: `0L 0, 1L 1, ${het}L 1, ${het + 1}L 0` }, but: { o: NGOI.join(" "), up, ...but } }, { tron: true }),
    ve: {
      outline: le(1) + vien + net("but", BUT, 2),
      "outline-duo": mo(0.3, mang("ca", PHU, 2) + mang("dai", `M7.5 ${Y1}H${x}V${Y2}H7.5Z`, 2, AN)) + le(1) + vien + mang("but", BUT, 2, 'opacity=".3"') + net("but", BUT),
      fill: khoi(LOT, `M6.6 3.6667H${x1}V21.3333H6.6Z`) + vien + mang("but", BUTT, 2),
      "fill-duo": khoet(den("but", HO), mo(0.4, mang("ca", HOP, 2))) + khoi(TRAI, `M9.3333 2.6667H${x1}V21.3333H9.3333L6.6 20V4Z`) + mang("but", BUTT),
    },
  };
};
export default {
  y: "Kẻ lại lề: bút ghé ngòi vào đáy hộp rồi kéo một nét thẳng lên tận nóc, nét tới đâu lề cũ biến mất tới đó, khoang trái rộng ra dần từ dưới lên, bút ngả nằm theo tay kéo, rồi nhấc đi thì lề bật về chỗ cũ",
  ...keLe(1000, {
    x: 11.5, ke: 140, xong: 430,
    but: { tx: "135S -2.5, 570L -2.5, 740S .2, 870S 0", ty: "135S -1.3, 150L -1.3, 430G -14.4, 475L -14.4, 725G .2, 860S 0", r: "135S -6, 150L -6, 415G 84, 475L 84, 690G -3, 860S 0" },
    buong: `480L 0, 600G ${XC - 11.5 - 0.6}, 710S ${+(XC - 11.5 + 0.25).toFixed(4)}, 820S ${+(XC - 11.5).toFixed(4)}`,
    mep: "190L 1, 260S .3, 330L .3, 430S 1, 500L 1, 560S .3, 600L .3, 690S 1", kin: "0L 1, 250L 1, 430G 0, 490L 0, 600G 1", ca: { tx: "480L 0, 600S -.7, 720S .2, 840S 0" },
  }),
};
