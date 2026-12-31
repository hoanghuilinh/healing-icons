import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// Thân người dùng chung cho các user-* có dấu ở góc dưới phải (user-ban, user-bookmark, user-clock, user-cloud...).
export const DAU = "M12 9.6667C14.0251 9.6667 15.6667 8.025 15.6667 6C15.6667 3.975 14.0251 2.3333 12 2.3333C9.975 2.3333 8.3333 3.975 8.3333 6C8.3333 8.025 9.975 9.6667 12 9.6667Z";
export const DAUT = "M12 10.0007C14.3936 10.0007 16.3333 8.0606 16.3333 5.6673C16.3333 3.2741 14.3936 1.334 12 1.334C9.6064 1.334 7.6667 3.2741 7.6667 5.6673C7.6667 8.0606 9.6064 10.0007 12 10.0007Z";
export const VAIT = "M3.4736 17.5565C4.9208 14.2876 8.1889 12 12 12C15.6845 12 18.8616 14.1383 20.3763 17.2343C20.4752 17.4365 20.5719 17.6435 20.6396 17.8525C21.1532 19.4407 20.2415 21.1403 18.6499 21.6417C16.94 22.1805 14.6763 22.6667 12 22.6667C9.3238 22.6667 7.06 22.1805 5.3501 21.6417C3.659 21.1089 2.7355 19.2248 3.4736 17.5565Z";
// Hở quanh đầu ở hai bản tô: chỉ chạm tới vai khi đầu cúi, nên đầu và vai không dính thành khối.
const LOK = den("mat", "M12 11.6a5.9333 5.9333 0 1 0 0-11.8667 5.9333 5.9333 0 0 0 0 11.8667");
/** Người và dấu ở bốn style. Bộ phận của người: "vai" và "mat" (cái đầu), cho cả hai `up: "than"` để cùng nghiêng.
 * vai: nét vai của hình gốc (hai bản nét); ho: khoảng hở 1,5 quanh dấu, viết bằng den(...) gắn vào chính dấu. Hai bản tô vẽ vai đủ rồi khoét theo dấu, nên người ngả hay dấu nảy thì khe vẫn đều và không lòi mảnh vụn.
 * dau(màu, style): hình dấu. Đứng yên: đầu cách vai 1 ở bản nét, 1,5 ở bản tô, nên đầu chỉ cúi được 0,4 so với vai. */
export const nguoi = ({ vai, ho }, dau) => ({
  outline: net("vai", vai) + net("mat", DAU) + dau(2, "outline"),
  "outline-duo": mang("mat", DAU, 2, 'opacity=".3"') + net("vai", vai) + net("mat", DAU) + dau(1, "outline-duo"),
  fill: khoet(ho + LOK, mang("vai", VAIT)) + mang("mat", DAUT) + dau(2, "fill"),
  "fill-duo": khoet(ho + LOK, mang("vai", VAIT, 2, 'opacity=".4"')) + mang("mat", DAUT, 2, 'opacity=".4"') + dau(1, "fill-duo"),
});
const TAM = "M21 21.6667H21.5773C22.6281 21.6667 23.266 20.5077 22.7037 19.6199L18.7931 13.4452C18.2696 12.6186 17.0637 12.6186 16.5403 13.4452L12.6296 19.6199C12.0673 20.5076 12.7052 21.6667 13.756 21.6667H14.3333", THAN = "M17.6667 17V19.6667", CHAM = "M17.6667 23.3333a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M23.5488 19.0841L19.638 12.9095C19.2076 12.2305 18.4707 11.8242 17.6667 11.8242C16.8627 11.8242 16.1256 12.2305 15.6953 12.9095L11.7845 19.0841C11.3295 19.8029 11.3015 20.7124 11.7116 21.4579C12.1217 22.2033 12.9049 22.6661 13.7559 22.6661H21.5775C22.4284 22.6661 23.2116 22.2032 23.6217 21.4579C24.0319 20.7125 24.0039 19.8029 23.5488 19.0841Z", THANT = "M17.6667 14.9995V17.3328", CHAMT = "M17.6667 21.3328a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const DUR = 900, T = 320;
// Cùng nhịp với biển ở file-alert: tam giác đứng trên cạnh đáy nên lắc là đổi chân (CHAN là nửa bề rộng chân). Góc phải sát mép 24 nên lúc động giữ lùi vào 0,12.
const CHAN = 4.9333, NGHIENG = track("r", `150O -5, 215L -5, ${T}F 0, 430O 11.5, 580S -4.4, 710S 1.8, 830S 0`, DUR), NHAC = track("ty", `150O -.1333, 215L -.1333, ${T}F 0`, DUR), LUI = track("tx", `150G -.16, ${T}G -.3333, 430O -.6667, 580G -.2667, 780G -.16, 890G 0`, DUR);
const lac = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c), dac = (c) => khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t");
export default {
  y: "Biển tam giác nghiêng lên, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, người giật bắn mình nhảy lên so vai rồi rơi xuống nhún nhẹ",
  spec: spec(DUR, {
    dau: khung(DUR, "17.6667 22.6667", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: tai(NHAC, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }),
    than2: { o: "17.6667 22.8", up: "dau", ty: `150O -1.4667, 215L -1.4667, ${T}F 0`, s: `150O .84, 215L .84, ${T}F 1.07, 400L 1.07, 560G 1` },
    than: { o: "12 22.6667", ty: `${T}L 0, 415O -1.0667, 450L -1.0667, 560F .2, 700G 0`, r: `${T}L 0, 425O -6, 460L -6, 660G .9, 790G 0`, tx: `${T}L 0, 425O -.6667, 460L -.6667, 680G 0` },
    vai: { o: "12 22.6667", up: "than", ty: `${T}L 0, 405O -.4667, 450L -.4667, 560G 0`, sy: `560L 1, 630O .94, 780G 1` },
    mat: { o: "12 6", up: "than", ty: `560L 0, 640O .4667, 790G 0`, tx: `${T}L 0, 440O -.4667, 480L -.4667, 660G .1333, 800G 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M12.0833 13.0068C12.0553 13.0055 12.0283 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6876C6.4718 20.9473 7.4572 21.1763 8.5313 21.3549", ho: den("dau", TAMT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"') }, (c, s) => (/fill/.test(s) ? dac(c) : lac(c))),
};
