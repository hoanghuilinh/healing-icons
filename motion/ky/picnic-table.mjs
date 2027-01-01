import { spec, net, mang, mo } from "./_dung.mjs";
const n4 = (v) => +v.toFixed(4), DAI = Math.hypot(4, 14), NGHI = Math.atan2(4, 14), DO = Math.PI / 180;
/** Chân doãi thêm `do` độ quanh chỗ bắt vào mặt bàn mà bàn chân vẫn chạm đất thì mặt bàn hạ bấy nhiêu. */
const ha = (a) => 14 - DAI * Math.cos(NGHI + a * DO);
const moc = (M, f) => M.map(([t, e, v]) => `${t}${e} ${n4(f(v))}`).join(", ");
/** Bàn dã ngoại. ngh: [lúc, đường cong, độ] nghiêng cả bàn, âm là tựa chân trái, dương là tựa chân phải (phải đi qua 0 bằng một mốc riêng); doai: độ doãi của hai chân; dua: độ chân phải đu lúc nhấc khỏi đất; tx, nhac: dời ngang và nhấc cả bàn. */
export const banGap = (dur, { ngh, doai, dua, tx = "0L 0", nhac = "0L 0", ghe = 0.6 }) => {
  const ty = moc(doai, ha), chan = (x, r) => ({ o: `${x} 5`, up: "than", ty, r });
  return spec(dur, {
    than: { o: "3.6667 20", r: moc(ngh, (v) => v), ty: nhac === "0L 0" ? moc(ngh, (v) => (v > 0 ? -16.6667 * Math.sin(v * DO) : 0)) : nhac, tx },
    mat: { o: "12 5", up: "than", ty }, ghe: { o: "12 12.3333", up: "than", ty: moc(doai, (v) => ha(v) * ghe) },
    trai: chan(7.6667, moc(doai, (v) => v)), phai: chan(16.3333, dua),
  }, { tron: true });
};
const NET = ["M7.6667 5L3.6667 19", "M16.3333 5L20.3333 19", "M2.3333 12.3333H21.6667", "M19.6667 5H4.3333"];
const netB = (c) => net("trai", NET[0], c) + net("phai", NET[1], c) + net("ghe", NET[2]) + net("mat", NET[3]);
const TO = ["m3.6673 20c-.0912 0-.1836-.0124-.2753-.0384-.5312-.1517-.8385-.7051-.6868-1.2363L6.7051 4.7252c.1517-.5312.7077-.8385 1.2363-.6868.5312.1517.8385.7051.6868 1.2363l-4 14c-.1256.4395-.526.7252-.9609.7252Z", "m20.3327 20c-.4349 0-.8353-.2859-.9609-.7252l-4-14c-.1517-.5312.1556-1.0847.6868-1.2363.528-.1529 1.0847.1543 1.2363.6868l4 14c.1517.5312-.1556 1.0847-.6868 1.2363-.0917.026-.1843.0384-.2753.0384Z"];
const GHE = "m21.6667 13.3333H2.3333c-.5521 0-1-.4479-1-1s.4479-1 1-1h19.3333c.5521 0 1 .4479 1 1s-.4479 1-1 1Z", MAT = "m19.6667 6H4.3333c-.5521 0-1-.4479-1-1s.4479-1 1-1h15.3333c.5521 0 1 .4479 1 1s-.4479 1-1 1Z";
const van = mang("ghe", GHE) + mang("mat", MAT);
export default {
  y: "Có người ngồi phịch xuống băng ghế trái làm cả bàn bập bênh chổng lên bên phải, người thứ hai ngồi xuống bên kia thì bàn dập về, hai chân doãi ra, mặt bàn và băng ghế lún rồi bật lại đứng vững",
  spec: banGap(920, {
    doai: [[110, "O", 3.5], [150, "L", 3.5], [300, "G", 0], [525, "L", 0], [605, "O", 10], [750, "G", -1.5], [870, "G", 0]],
    dua: "110O -3.5, 150L -3.5, 300G 4, 380G 5, 525F 0, 605O -10, 750G 1.5, 870G 0",
    ngh: [[135, "L", 0], [345, "O", -10], [400, "L", -10], [525, "F", 0], [620, "L", 0], [700, "O", 1.4], [790, "F", 0]],
    tx: "135L 0, 345O .5, 400L .5, 525F 0",
  }),
  ve: { outline: netB(2), "outline-duo": netB(1), fill: mang("trai", TO[0], 2) + mang("phai", TO[1], 2) + van, "fill-duo": mo(0.4, mang("trai", TO[0], 2), mang("phai", TO[1], 2)) + van },
};
