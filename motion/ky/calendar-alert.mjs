import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
// ---- Thân lịch dùng chung cho các calendar-* sau: tờ lịch ("trang") treo trên hai khoen ("v1", "v2"), khoen móc cố định ở đầu trên, đầu dưới luôn cài đúng vào mép tờ lịch. ----
const DAU = "M2.25 5.25a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v1.5H2.25z", KHOEN = [5.75, 12.25];
const DAUD = "M4.25 2.5h9.5a2.75 2.75 0 0 1 2.75 2.75V6.5h-15V5.25A2.75 2.75 0 0 1 4.25 2.5";
// Mỗi khoen: lúc nghỉ là nét gốc (v), lúc động là một nét liền dài DAIK vẽ bằng d từ mép tờ lịch lên chỗ móc (n), dài ngắn mà vẫn đủ dày.
const DAIK = 3.4, hai = KHOEN.map((x, i) => net(`v${i + 1}`, `M${x} 1.25v2`) + net(`n${i + 1}`, `M${x} 3.25v-${DAIK}`, 1, AN)).join("");
/** Lịch và dấu ở bốn style.
 * canh: cạnh phải dừng ở y nào (6.75 là hết vạch tiêu đề); day: cạnh đáy dừng ở x nào; to: mảng tờ lịch của SVG gốc fill-duo (đã khuyết sẵn quanh dấu, đi theo tờ lịch); ho: khoảng hở đi theo dấu (chuỗi hình đen); dau(màu, style): hình dấu. */
export const lich = ({ canh = 6.75, day, to, ho = "" }, dau) => {
  const vien = net("trang", `M15.75 ${canh}V5.25a2 2 0 0 0-2-2h-9.5a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2H${day}M2.25 6.75h13.5`), khoen = hai;
  const phai = canh > 7.5 ? `H15V${canh}a.75.75 0 0 0 1.5 0V5.25` : "H15.75a.75.75 0 0 0 .75-.75V5.25";
  return {
    outline: khoen + vien + dau(2, "outline"),
    "outline-duo": mang("trang", DAU, 2, 'opacity=".3"') + khoen + vien + dau(1, "outline-duo"),
    fill: khoen + mang("trang", `M13.75 2.5H4.25A2.75 2.75 0 0 0 1.5 5.25v8.5a2.75 2.75 0 0 0 2.75 2.75H${day}a.75.75 0 0 0 0-1.5H4.25A1.25 1.25 0 0 1 3 13.75V7.5${phai}A2.75 2.75 0 0 0 13.75 2.5Z`) + dau(2, "fill"),
    "fill-duo": khoet(ho, mang("trang", to, 2, 'opacity=".4"'), "p") + mang("trang", DAUD) + khoen + dau(1, "fill-duo"),
  };
};
/** Cú đẩy của tờ lịch, viết bằng track chữ: goc xoay quanh giữa hai khoen (dương thì đáy sang trái, tối đa khoảng 6), ngang và xuong dời tờ lịch. Khoen tự nghiêng theo, và dài ra (tối đa 1,4) khi tờ lịch bị kéo xuống. */
export const treo = (dur, { goc = "0L 0", ngang = "0L 0", xuong = "0L 0" }) => {
  const [A, X, Y] = [goc, ngang, xuong].map((s) => doc(s, dur)), DO = 180 / Math.PI, op = (a, b) => `0L ${a}, 1L ${b}, ${dur - 2}L ${b}, ${dur - 1}L ${a}`;
  const bp = { trang: khung(dur, "9 3.25", undefined, (t) => ({ r: A(t), tx: X(t), ty: Y(t) })) };
  KHOEN.forEach((x, i) => {
    const dx = x - 9;
    bp[`v${i + 1}`] = { o: `${x} 3.25`, op: op(1, 0) };
    // vx, vy: từ chỗ móc xuống lỗ treo trên mép tờ lịch.
    bp[`n${i + 1}`] = { ...khung(dur, `${x} 3.25`, undefined, (t) => { const a = A(t) / DO, vx = X(t) + dx * (Math.cos(a) - 1), vy = 2 + Y(t) + dx * Math.sin(a); return { r: Math.atan2(-vx, vy) * DO, tx: vx, ty: vy - 2, d: 1 - Math.max(2, Math.hypot(vx, vy)) / DAIK }; }), op: op(0, 1) };
  });
  return bp;
};

// ---- calendar-alert ----
const TAM = "M15.75 16.75H16.183C16.9711 16.75 17.4495 15.8808 17.0278 15.2149L14.0948 10.5839C13.7022 9.964 12.7978 9.964 12.4052 10.5839L9.47217 15.2149C9.05047 15.8807 9.52888 16.75 10.317 16.75H10.75", THAN = "M13.25 13.25V15.25", CHAM = "M13.25 18a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M17.6616 14.8137L14.7285 10.1828C14.4057 9.67347 13.853 9.36877 13.25 9.36877C12.647 9.36877 12.0942 9.67347 11.7715 10.1828L8.83841 14.8137C8.49711 15.3528 8.47611 16.0349 8.78371 16.594C9.09131 17.1531 9.67871 17.5002 10.3169 17.5002H16.1831C16.8213 17.5002 17.4087 17.153 17.7163 16.594C18.0239 16.035 18.0029 15.3528 17.6616 14.8137Z", THANT = "M13.25 11.75V13.5", CHAMT = "M13.25 16.5a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TO = "m7.5713,14.0107l2.9326-4.6309c.5986-.9458,1.626-1.5112,2.7461-1.5112,1.1182,0,2.1445.5645,2.7451,1.5103l.5049.7971v-4.676H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h2.9047c-.1992-.8401-.0583-1.7395.4166-2.4893Z";
const DUR = 900, T = 320, CHAN = 3.7;
// Cùng nhịp với biển ở file-alert: tam giác lắc là đổi chân (CHAN là nửa bề rộng chân), chân được lún 0,25 để đỉnh biển không chạm vạch tiêu đề. Đáy và mép phải chạm 18 nên lúc động giữ lùi vào 0,12.
const NGHIENG = track("r", `150O -5, 215L -5, ${T}F 0, 430O 12, 580S -5, 710S 2, 830S 0`, DUR), LUI = track("tx", `150G -.12, ${T}G -.25, 430O -.5, 580G -.2, 800G -.12, 897G -.1, 899L 0`, DUR), DAY = track("ty", "150G -.12, 800G -.12, 897G -.1, 899L 0", DUR);
export default {
  y: "Biển tam giác nghiêng lấy đà, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, hất tờ lịch đu ra xa quanh hai khoen treo rồi đu về",
  spec: spec(DUR, {
    ...treo(DUR, { goc: `${T + 10}L 0, ${T + 135}O 4.6, ${T + 165}L 4.6, 620S -1.6, 740S .7, 850S 0`, ngang: `${T + 10}L 0, ${T + 135}O -.4, ${T + 165}L -.4, 620S .12, 760S 0`, xuong: `${T + 10}L 0, ${T + 135}O -.12, ${T + 165}L -.12, 620S 0` }),
    dau: khung(DUR, "13.25 17.5", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: tai(DAY, t) + Math.min(0, 0.25 - CHAN * Math.abs(Math.sin((r * Math.PI) / 180))) }; }, [897, 899]),
    than2: { o: "13.25 17.6", up: "dau", ty: `150O -1.1, 215L -1.1, ${T}F 0`, s: `150O .84, 215L .84, ${T}F 1.07, 400L 1.07, 560G 1` },
  }, { tron: true }),
  ve: lich({ day: 6.3174, to: TO, ho: den("dau", TAMT, 'stroke="#000" stroke-width="3" stroke-linejoin="round"') }, (c, s) =>
    s.startsWith("fill") ? khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t") : net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c)),
};
