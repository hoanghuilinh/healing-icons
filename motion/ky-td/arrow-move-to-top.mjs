import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-move-to-top.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1050, dao = (m) => m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => `${-x}`);
const DAT = "20L 0, 95S 3.4, 325L 3.4, 400S -.3, 445S 0", TY = "530L 0, 575O -1.6, 660S .6, 750S 0", OAN = "440L 0, 495S 21, 528L 21, 575O -14, 665S 7, 750S -3, 830S 0";
// Thân nghiêng mà khung bao ôm sát nét thẳng thì Chromium vẽ mép thành bậc thang. Nối thêm đoạn ngang dài NOI ở cuối nét (không bao giờ vẽ tới), quy lại kênh d theo chiều dài mới.
const NOI = 9, TI = HINH.toi / (HINH.toi + NOI), noiD = (o) => ({ ...o, tl: { ...o.tl, d: o.tl.d.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +((1 - TI) / 1.01 + x * TI).toFixed(4)) } });
export default {
  y: "Mũi tên dậm xuống làm vạch dưới tụt khỏi khung rồi bị hất vọt lên, hai vạch ngắn mở toang sang hai bên cho qua rồi khép lại đỡ, oằn xuống như ván nhún, bật mũi tên vọt khỏi nóc khung, lắc lư hãm lại rồi hạ về chỗ",
  spec: spec(DUR, {
    ...noiD(tenManh(DUR, HINH, {
      mui: "215S -10.6, 260L -10.6, 395O -.6, 450F -3.3, 510S -4.4, 530L -4.4, 640O 5.2, 690L 5.2, 860S -.6, 1000S 0", duoi: "215S -4, 265L -4, 405O 1.6, 455F -.2, 515S -.9, 538L -.9, 660O 2, 700L 2, 870S -.7, 1000S 0", cup: "215S 0, 265L 0, 310S 10, 335L 10, 390S -4, 510S -8, 535L -8, 620S 9, 690L 9, 820S -4, 950S 0",
      nghieng: "560L 0, 650S 7, 750S -6, 850S 3, 960S 0",
    }, 8)),
    du: { o: "12 20.3333", ty: "20L 0, 212S 3, 262L 3, 365O -.9, 450S .4, 540L .4, 620S -.3, 720L -.3, 850S 0" },
    ca: { o: "3.6667 13.6667", tx: dao(DAT), ty: TY, r: OAN }, cb: { o: "20.3333 13.6667", tx: DAT, ty: TY, r: dao(OAN) },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([k, v]) => [k, v.replace(/(data-part="tl"[^>]* d="[^"]+)/g, "$1h3h-6")])),
};
