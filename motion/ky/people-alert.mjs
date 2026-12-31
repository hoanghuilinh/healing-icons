import { spec, net, mang, mo, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
const TAM = "M15.3333 21.6667H15.9107C16.9613 21.6667 17.6 20.508 17.0373 19.62L13.1267 13.4453C12.6027 12.6187 11.3973 12.6187 10.8733 13.4453L6.9627 19.62C6.4 20.508 7.0387 21.6667 8.0893 21.6667H8.6667", THAN = "M12 17V19.6667", CHAM = "M12 23.3333a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M17.8821 19.0849L13.9713 12.9104C13.5409 12.2313 12.804 11.8251 12 11.8251C11.196 11.8251 10.4589 12.2313 10.0287 12.9104L6.1179 19.0849C5.6628 19.8037 5.6348 20.7132 6.0449 21.4587C6.4551 22.2041 7.2383 22.6669 8.0892 22.6669H15.9108C16.7617 22.6669 17.5449 22.204 17.9551 21.4587C18.3652 20.7133 18.3372 19.8037 17.8821 19.0849Z", THANT = "M12 15.0003V17.3336", CHAMT = "M12 21.3336a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
// Người bên trái; người bên phải là ảnh gương qua x = 9.
const DAU1 = "M6.6667 7a2.3333 2.3333 0 1 0 0-4.6667a2.3333 2.3333 0 1 0 0 4.6667Z", DAU2 = "M17.3333 7a2.3333 2.3333 0 1 0 0-4.6667a2.3333 2.3333 0 1 0 0 4.6667Z", VAI1 = "M8.0723 10.5487C7.6287 10.4088 7.1564 10.3333 6.6667 10.3333C4.0893 10.3333 2 12.4227 2 15", VAI2 = "M15.9277 10.5487C16.3713 10.4088 16.8436 10.3333 17.3333 10.3333C19.9107 10.3333 22 12.4227 22 15";
const DAU1T = "M6.6667 7.6667a3 3 0 1 0 0-6a3 3 0 1 0 0 6Z", DAU2T = "M17.3333 7.6667a3 3 0 1 0 0-6a3 3 0 1 0 0 6Z";
const VAI1T = "M0.8124 14.3077C1.4347 11.4624 3.9667 9.332 7 9.332C8.1744 9.332 9.2736 9.6514 10.216 10.2079C9.4562 10.5509 8.8006 11.1118 8.3391 11.8402L4.7525 17.5029C3.9717 17.3897 3.2005 17.2203 2.4452 16.9919C1.3616 16.6639 0.5415 15.5503 0.8124 14.3077Z", VAI2T = "M19.2476 17.5029C20.0283 17.3897 20.7997 17.2201 21.5549 16.9917C22.6385 16.6639 23.4584 15.5503 23.1876 14.3077C22.5653 11.4624 20.0332 9.332 17 9.332C15.8256 9.332 14.7264 9.6514 13.784 10.2079C14.5437 10.5507 15.1991 11.1115 15.6607 11.8397L19.2476 17.5029Z";
const DUR = 900, T = 315;
// Biển đứng trên cạnh đáy nên lắc là đổi chân, góc bên này chống thì góc bên kia nhấc (CHAN là nửa bề rộng chân).
const CHAN = 4.9333, NGHIENG = track("r", `150O -3.5, 200L -3.5, ${T}F 0, 425O 9.5, 565S -4.5, 690S 1.8, 800S 0`, DUR), NHAC = track("ty", `150O -.9333, 200L -.9333, ${T}F 0`, DUR);
// Khoảng hở 1,5 quanh biển đi theo biển (hẹp hơn hình gốc 0,1 để lúc nghỉ không gọt mép vai).
const HO = den("bien", TAMT, 'stroke="#000" stroke-width="3.7333" stroke-linejoin="round"');
/** Một người giật mình ngả ra phía ngoài: d = -1 bên trái, 1 bên phải; tre: trễ bao nhiêu. */
const giat = (d, tre) => ({
  vai: { o: `${12 + d * 8} 16.6667`, r: `${T + tre}L 0, ${T + 105 + tre}O ${d * 9.5}, ${T + 160 + tre}L ${d * 9.5}, ${645 + tre}G ${-d * 1.2}, ${790 + tre}G 0`, ty: `${T + tre}L 0, ${T + 95 + tre}O -.8, ${T + 130 + tre}L -.8, ${T + 235 + tre}F 0` },
  dau: { o: `${12 + d * 5.3333} 4.6667`, tx: `${T + tre}L 0, ${T + 125 + tre}O ${d * 0.6667}, ${T + 175 + tre}L ${d * 0.6667}, ${670 + tre}G ${-d * 0.2667}, ${810 + tre}G 0`, ty: `${T + tre}L 0, ${T + 125 + tre}O -.2667, ${T + 175 + tre}L -.2667, ${670 + tre}G .1333, ${810 + tre}G 0` },
});
const A = giat(-1, 0), B = giat(1, 20);
const nguoi = () => net("dau1", DAU1) + net("vai1", VAI1) + net("dau2", DAU2) + net("vai2", VAI2);
const nguoiT = (c) => mang("dau1", DAU1T, c) + mang("dau2", DAU2T, c) + khoet(HO, mang("vai1", VAI1T, c) + mang("vai2", VAI2T, c), "v");
const bien = (c) => net("bien", TAM, c) + net("than", THAN, c) + mang("than", CHAM, c), bienT = (c) => khoet(netDen("than", THANT) + den("than", CHAMT), mang("bien", TAMT, c), "t");
export default {
  y: "Biển báo nhấc nghiêng lên rồi dậm mạnh xuống đất, dấu than gõ theo, biển lắc từ chân này sang chân kia, hai người giật mình bật ngả ra hai bên rồi đứng thẳng lại",
  spec: spec(DUR, {
    bien: khung(DUR, "12 22.6667", undefined, (t) => { const r = tai(NGHIENG, t); return { r, ty: tai(NHAC, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }),
    than: { o: "12 22.6667", up: "bien", ty: `150O -.3333, 200L -.3333, ${T + 25}F .5333, ${T + 70}L .5333, 500G -.2, 640G 0` },
    vai1: A.vai, dau1: { ...A.dau, up: "vai1" }, vai2: B.vai, dau2: { ...B.dau, up: "vai2" },
  }, { tron: true }),
  ve: {
    outline: nguoi() + bien(2),
    "outline-duo": mang("dau1", DAU1, 2, 'opacity=".3"') + mang("dau2", DAU2, 2, 'opacity=".3"') + net("vai1", VAI1) + nguoi() + bien(1),
    fill: nguoiT(1) + bienT(2),
    "fill-duo": mo(0.4, nguoiT(2)) + bienT(1),
  },
};
