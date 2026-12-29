import { spec, net, mang, mo, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
const TAM = "M11.5 16.25H11.933C12.721 16.25 13.2 15.381 12.778 14.715L9.845 10.084C9.452 9.464 8.548 9.464 8.155 10.084L5.222 14.715C4.8 15.381 5.279 16.25 6.067 16.25H6.5", THAN = "M9 12.75V14.75", CHAM = "M9 17.5a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M13.4116 14.3137L10.4785 9.68279C10.1557 9.17349 9.60301 8.86879 9 8.86879C8.39701 8.86879 7.84421 9.17349 7.52151 9.68279L4.58841 14.3137C4.24711 14.8528 4.22611 15.5349 4.53371 16.094C4.84131 16.6531 5.42871 17.0002 6.06691 17.0002H11.9331C12.5713 17.0002 13.1587 16.653 13.4663 16.094C13.7739 15.535 13.7529 14.8528 13.4116 14.3137Z", THANT = "M9 11.2502V13.0002", CHAMT = "M9 16.0002a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
// Người bên trái; người bên phải là ảnh gương qua x = 9.
const DAU1 = "M5 5.25a1.75 1.75 0 1 0 0-3.5a1.75 1.75 0 1 0 0 3.5Z", DAU2 = "M13 5.25a1.75 1.75 0 1 0 0-3.5a1.75 1.75 0 1 0 0 3.5Z", VAI1 = "M6.0542 7.9115C5.7215 7.8066 5.3673 7.75 5 7.75C3.067 7.75 1.5 9.317 1.5 11.25", VAI2 = "M11.9458 7.9115C12.2785 7.8066 12.6327 7.75 13 7.75C14.933 7.75 16.5 9.317 16.5 11.25";
const DAU1T = "M5 5.75a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 1 0 0 4.5Z", DAU2T = "M13 5.75a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 1 0 0 4.5Z";
const VAI1T = "M0.609301 10.7308C1.07599 8.59679 2.97503 6.99902 5.24998 6.99902C6.13078 6.99902 6.95523 7.23853 7.66202 7.65594C7.09215 7.91315 6.60045 8.33387 6.25431 8.88017L3.56434 13.1272C2.97879 13.0423 2.40035 12.9152 1.83389 12.7439C1.0212 12.4979 0.406149 11.6627 0.609301 10.7308Z", VAI2T = "M14.4357 13.1272C15.0212 13.0423 15.5998 12.9151 16.1662 12.7438C16.9789 12.4979 17.5938 11.6627 17.3907 10.7308C16.924 8.59679 15.0249 6.99902 12.75 6.99902C11.8692 6.99902 11.0448 7.23852 10.338 7.6559C10.9078 7.91306 11.3993 8.33366 11.7455 8.87978L14.4357 13.1272Z";
const DUR = 900, T = 315;
// Biển đứng trên cạnh đáy nên lắc là đổi chân, góc bên này chống thì góc bên kia nhấc (CHAN là nửa bề rộng chân).
const CHAN = 3.7, NGHIENG = track("r", `150O -3.5, 200L -3.5, ${T}F 0, 425O 9.5, 565S -4.5, 690S 1.8, 800S 0`, DUR), NHAC = track("ty", `150O -.7, 200L -.7, ${T}F 0`, DUR);
// Khoảng hở 1,5 quanh biển đi theo biển (hẹp hơn hình gốc 0,1 để lúc nghỉ không gọt mép vai).
const HO = den("bien", TAMT, 'stroke="#000" stroke-width="2.8" stroke-linejoin="round"');
/** Một người giật mình ngả ra phía ngoài: d = -1 bên trái, 1 bên phải; tre: trễ bao nhiêu. */
const giat = (d, tre) => ({
  vai: { o: `${9 + d * 6} 12.5`, r: `${T + tre}L 0, ${T + 105 + tre}O ${d * 9.5}, ${T + 160 + tre}L ${d * 9.5}, ${645 + tre}G ${-d * 1.2}, ${790 + tre}G 0`, ty: `${T + tre}L 0, ${T + 95 + tre}O -.6, ${T + 130 + tre}L -.6, ${T + 235 + tre}F 0` },
  dau: { o: `${9 + d * 4} 3.5`, tx: `${T + tre}L 0, ${T + 125 + tre}O ${d * 0.5}, ${T + 175 + tre}L ${d * 0.5}, ${670 + tre}G ${-d * 0.2}, ${810 + tre}G 0`, ty: `${T + tre}L 0, ${T + 125 + tre}O -.2, ${T + 175 + tre}L -.2, ${670 + tre}G .1, ${810 + tre}G 0` },
});
const A = giat(-1, 0), B = giat(1, 20);
const nguoi = () => net("dau1", DAU1) + net("vai1", VAI1) + net("dau2", DAU2) + net("vai2", VAI2);
const nguoiT = (c) => mang("dau1", DAU1T, c) + mang("dau2", DAU2T, c) + khoet(HO, mang("vai1", VAI1T, c) + mang("vai2", VAI2T, c), "v");
const bien = (c) => net("bien", TAM, c) + net("than", THAN, c) + mang("than", CHAM, c), bienT = (c) => khoet(netDen("than", THANT) + den("than", CHAMT), mang("bien", TAMT, c), "t");
export default {
  y: "Biển báo nhấc nghiêng lên rồi dậm mạnh xuống đất, dấu than gõ theo, biển lắc từ chân này sang chân kia, hai người giật mình bật ngả ra hai bên rồi đứng thẳng lại",
  spec: spec(DUR, {
    bien: khung(DUR, "9 17", undefined, (t) => { const r = tai(NGHIENG, t); return { r, ty: tai(NHAC, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }),
    than: { o: "9 17", up: "bien", ty: `150O -.25, 200L -.25, ${T + 25}F .4, ${T + 70}L .4, 500G -.15, 640G 0` },
    vai1: A.vai, dau1: { ...A.dau, up: "vai1" }, vai2: B.vai, dau2: { ...B.dau, up: "vai2" },
  }, { tron: true }),
  ve: {
    outline: nguoi() + bien(2),
    "outline-duo": mang("dau1", DAU1, 2, 'opacity=".3"') + mang("dau2", DAU2, 2, 'opacity=".3"') + net("vai1", VAI1) + nguoi() + bien(1),
    fill: nguoiT(1) + bienT(2),
    "fill-duo": mo(0.4, nguoiT(2)) + bienT(1),
  },
};
