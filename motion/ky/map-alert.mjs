import { spec, track, net, mang, khoet, den } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { giay, veBanDo } from "./map-check.mjs";
const TAM = "M21 21.6667H21.5773C22.6281 21.6667 23.266 20.5077 22.7037 19.6199L18.7931 13.4452C18.2696 12.6187 17.0637 12.6187 16.5403 13.4452L12.6296 19.6199C12.0673 20.5076 12.7052 21.6667 13.756 21.6667H14.3333", THAN = "M17.6667 17V19.6667", CHAM = "M17.6667 23.3333a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M23.5488 19.0849L19.638 12.9104C19.2076 12.2313 18.4707 11.8251 17.6667 11.8251C16.8627 11.8251 16.1256 12.2313 15.6953 12.9104L11.7845 19.0849C11.3295 19.8037 11.3015 20.7132 11.7116 21.4587C12.1217 22.2041 12.9049 22.6669 13.7559 22.6669H21.5775C22.4284 22.6669 23.2116 22.204 23.6217 21.4587C24.0319 20.7133 24.0039 19.8037 23.5488 19.0849Z", THANT = "M17.6667 15.0003V17.3336", CHAMT = "M17.6667 21.3336a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
export const PHAI = 10.6409, DAY = 9.0149;
const CHAN = 4.9333;
/** Biển tam giác đứng trên cạnh đáy nên lắc là đổi chân: góc bên này chống xuống thì góc bên kia nhấc lên (CHAN là nửa bề rộng chân). nghieng, nhac, lui: góc, độ nhấc, dời ngang. */
export const bien = (dur, { nghieng, nhac, lui, moc = [] }) => {
  const R = track("r", nghieng, dur), C = track("ty", nhac, dur), L = track("tx", lui, dur);
  return khung(dur, "17.6667 22.6667", undefined, (t) => { const r = tai(R, t); return { r, tx: tai(L, t), ty: tai(C, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }, moc);
};
const DUR = 900, T = 320, lo = (d, w) => den("dau", d, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`);
const dau = (c, s) => (/fill/.test(s) ? khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t") : net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c));
const KHUYET = "M30 10.3898H21.6667L20.888 11.2596C19.0872 9.2408 15.8067 9.3545 14.1693 11.5994L14.0052 11.839L10.0951 18.0135C10.0206 18.1311 9.9536 18.2513 9.8919 18.3716L8.6992 17.7999V30H30Z", KHUYETT = "M30 13.9544H22.6667L21.3272 11.8397C20.5309 10.5832 19.1572 9.8251 17.6667 9.8251C16.1763 9.8251 14.8023 10.583 14.0057 11.8402L10.0947 18.0151C9.8622 18.3824 9.6897 18.7765 9.5777 19.1837V30H30Z", GIAY = { phai: PHAI, day: DAY, nep: 10.3 };
const du = (ve) => ({ ...ve, fill: `<g data-lop="" transform="translate(0 .6667)">${ve.fill}</g>` }); // Hình gốc Fill nằm thấp hơn ba bản kia 0,6667.
// Khi đi theo biển, mép khuyết kéo dài thẳng ra ngoài tờ giấy, để giấy hay biển dời chỗ cũng không lòi góc vuông.
const KEO = KHUYET.replace("L8.6992 17.7999V30", "V30"), KEOT = KHUYETT.replace("M30 13.9544H22.6667", "M30 25.5317L22.6667 13.9544").replace("V30H30Z", "V30Z");
/** Bản tự do: góc khuyết đi theo biển (không theo tờ giấy), nên giấy bật cao hay sụp sâu thì khoảng hở quanh biển vẫn đều. */
export const veTheoBien = () => du(veBanDo({ ...GIAY, choTrai: true, khuyet: "M40 40h1v1Z", ho: den("dau", KEO), hoT: den("dau", KEOT) }, dau));
export default {
  y: "Biển tam giác nhấc nghiêng lên, dấu than gõ mạnh xuống, góc bản đồ bị nện rung bần bật, từng đợt sóng chạy qua các nếp gấp từ dấu sang trái rồi tắt dần, biển lắc từ chân này sang chân kia",
  spec: spec(DUR, {
    // Khác các map-* khác ở nhịp rung: góc phải sụp, bật lên, sụp nhẹ rồi yên.
    ...giay(DUR, { cham: T, sup: 1.7, gap: 0.12, tre: 30, phai: PHAI, day: DAY, nhip: [[80, "O", 1], [195, "S", -0.75], [310, "S", 0.35], [420, "S", 0]], rut: { phai: `50L 0, 150O 1.8, 215L 1.8, ${T}F .2, 430O 1.4, 580S 0` } }),
    // Biển sát mép phải: lúc động giữ lùi vào 0,16.
    dau: bien(DUR, { nghieng: `150O -5.5, 215L -5.5, ${T}F 0, 430O 11.5, 580S -5.2, 710S 2.2, 830S 0`, nhac: `150O -1.6, 215L -1.6, ${T}F 0`, lui: `2L -.16, 150G -.25, ${T}G -.3, 430O -.6667, 580G -.2667, 830G -.16, 897L -.16, 899L 0`, moc: [2, 897, 899] }),
    than2: { o: "17.6667 22.8", up: "dau", ty: `150O -1.4667, 215L -1.4667, ${T}F 0`, s: `150O .84, 215L .84, ${T}F 1.07, 400L 1.07, 560G 1` },
  }, { tron: true }),
  ve: du(veBanDo({ ...GIAY, ho: lo(TAM + "Z", 4.6), hoT: lo(TAMT, 2.4), khuyet: KHUYET, khuyetT: KHUYETT }, dau)),
};
