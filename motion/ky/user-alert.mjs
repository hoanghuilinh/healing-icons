import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// Thân người dùng chung cho các user-* có dấu ở góc dưới phải (user-ban, user-bookmark, user-clock, user-cloud...).
export const DAU = "M9 7.25C10.5188 7.25 11.75 6.01878 11.75 4.5C11.75 2.98122 10.5188 1.75 9 1.75C7.48122 1.75 6.25 2.98122 6.25 4.5C6.25 6.01878 7.48122 7.25 9 7.25Z";
export const DAUT = "M9 7.50049C10.7952 7.50049 12.25 6.04543 12.25 4.25049C12.25 2.45554 10.7952 1.00049 9 1.00049C7.20482 1.00049 5.75 2.45554 5.75 4.25049C5.75 6.04543 7.20482 7.50049 9 7.50049Z";
export const VAIT = "M2.60518 13.1674C3.69058 10.7157 6.14168 9 8.99999 9C11.7634 9 14.1462 10.6037 15.2822 12.9257C15.3564 13.0774 15.4289 13.2326 15.4797 13.3894C15.8649 14.5805 15.1811 15.8552 13.9874 16.2313C12.705 16.6354 11.0072 17 8.99999 17C6.99283 17 5.29503 16.6354 4.01259 16.2313C2.74425 15.8317 2.05162 14.4186 2.60518 13.1674Z";
// Hở quanh đầu ở hai bản tô: chỉ chạm tới vai khi đầu cúi, nên đầu và vai không dính thành khối.
const LOK = den("mat", "M9 8.7a4.45 4.45 0 1 0 0-8.9 4.45 4.45 0 0 0 0 8.9");
/** Người và dấu ở bốn style. Bộ phận của người: "vai" và "mat" (cái đầu), cho cả hai `up: "than"` để cùng nghiêng.
 * vai: nét vai của hình gốc (hai bản nét); ho: khoảng hở 1,5 quanh dấu, viết bằng den(...) gắn vào chính dấu. Hai bản tô vẽ vai đủ rồi khoét theo dấu, nên người ngả hay dấu nảy thì khe vẫn đều và không lòi mảnh vụn.
 * dau(màu, style): hình dấu. Đứng yên: đầu cách vai 1 ở bản nét, 1,5 ở bản tô, nên đầu chỉ cúi được 0,4 so với vai. */
export const nguoi = ({ vai, ho }, dau) => ({
  outline: net("vai", vai) + net("mat", DAU) + dau(2, "outline"),
  "outline-duo": mang("mat", DAU, 2, 'opacity=".3"') + net("vai", vai) + net("mat", DAU) + dau(1, "outline-duo"),
  fill: khoet(ho + LOK, mang("vai", VAIT)) + mang("mat", DAUT) + dau(2, "fill"),
  "fill-duo": khoet(ho + LOK, mang("vai", VAIT, 2, 'opacity=".4"')) + mang("mat", DAUT, 2, 'opacity=".4"') + dau(1, "fill-duo"),
});
const TAM = "M15.75 16.25H16.183C16.9711 16.25 17.4495 15.3808 17.0278 14.7149L14.0948 10.0839C13.7022 9.46398 12.7978 9.46398 12.4052 10.0839L9.47217 14.7149C9.05047 15.3807 9.52888 16.25 10.317 16.25H10.75", THAN = "M13.25 12.75V14.75", CHAM = "M13.25 17.5a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M17.6616 14.3131L14.7285 9.68216C14.4057 9.17286 13.853 8.86816 13.25 8.86816C12.647 8.86816 12.0942 9.17286 11.7715 9.68216L8.83841 14.3131C8.49711 14.8522 8.47611 15.5343 8.78371 16.0934C9.09131 16.6525 9.67871 16.9996 10.3169 16.9996H16.1831C16.8213 16.9996 17.4087 16.6524 17.7163 16.0934C18.0239 15.5344 18.0029 14.8522 17.6616 14.3131Z", THANT = "M13.25 11.2496V12.9996", CHAMT = "M13.25 15.9996a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const DUR = 900, T = 320;
// Cùng nhịp với biển ở file-alert: tam giác đứng trên cạnh đáy nên lắc là đổi chân (CHAN là nửa bề rộng chân). Góc phải sát mép 18 nên lúc động giữ lùi vào 0,12.
const CHAN = 3.7, NGHIENG = track("r", `150O -5, 215L -5, ${T}F 0, 430O 11.5, 580S -4.4, 710S 1.8, 830S 0`, DUR), NHAC = track("ty", `150O -.1, 215L -.1, ${T}F 0`, DUR), LUI = track("tx", `150G -.12, ${T}G -.25, 430O -.5, 580G -.2, 780G -.12, 890G 0`, DUR);
const lac = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c), dac = (c) => khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t");
export default {
  y: "Biển tam giác nghiêng lên, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, người giật bắn mình nhảy lên so vai rồi rơi xuống nhún nhẹ",
  spec: spec(DUR, {
    dau: khung(DUR, "13.25 17", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: tai(NHAC, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }),
    than2: { o: "13.25 17.1", up: "dau", ty: `150O -1.1, 215L -1.1, ${T}F 0`, s: `150O .84, 215L .84, ${T}F 1.07, 400L 1.07, 560G 1` },
    than: { o: "9 17", ty: `${T}L 0, 415O -.8, 450L -.8, 560F .15, 700G 0`, r: `${T}L 0, 425O -6, 460L -6, 660G .9, 790G 0`, tx: `${T}L 0, 425O -.5, 460L -.5, 680G 0` },
    vai: { o: "9 17", up: "than", ty: `${T}L 0, 405O -.35, 450L -.35, 560G 0`, sy: `560L 1, 630O .94, 780G 1` },
    mat: { o: "9 4.5", up: "than", ty: `560L 0, 640O .35, 790G 0`, tx: `${T}L 0, 440O -.35, 480L -.35, 660G .1, 800G 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M9.06249 9.7551C9.04149 9.7541 9.02119 9.75049 8.99999 9.75049C6.44899 9.75049 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5157C4.85388 15.7105 5.59288 15.8822 6.39848 16.0162", ho: den("dau", TAMT, 'stroke="#000" stroke-width="3" stroke-linejoin="round"') }, (c, s) => (/fill/.test(s) ? dac(c) : lac(c))),
};
