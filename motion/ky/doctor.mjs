import { spec, net, mang, khoet, den } from "./_dung.mjs";
const MU = "M17 7.6667C13.6667 5.8893 10.3333 5.8893 7 7.6667V3C10.3333 1.2227 13.6667 1.2227 17 3V7.6667Z", VAI = "M3.9373 21.3333C5.668 18.7227 8.6333 17 12 17 15.3667 17 18.332 18.7213 20.0627 21.3333", THE = "M13 21.6667H16";
// Đầu vẽ khép kín có vòm đỉnh, lúc nghỉ vòm nằm khuất trong mũ. Bản nét cắt đầu theo lòng mũ (mép cắt nằm dưới nét mũ); bản tô thì mũ đặc che sẵn.
const MAT = "M17 7.6667V8.6667C17 11.428 14.7613 13.6667 12 13.6667S7 11.428 7 8.6667V7.6667A5 2.2 0 0 1 17 7.6667Z", CHE = den("mu", MU);
const MUT = "M6 3V7.45C6 8.05 6.5 8.3 7 8.07L8 7.6347C10.6867 6.3653 13.3133 6.3653 16 7.6347L17 8.07C17.5 8.3 18 8.05 18 7.45V3C18 2.6307 17.7973 2.292 17.4707 2.1173C13.84 .1813 10.16 .1813 6.5293 2.1173C6.2027 2.2907 6 2.6307 6 3Z";
const DAUD = "M18 7.6667V8.6667C18 11.9803 15.3136 14.6667 12 14.6667S6 11.9803 6 8.6667V7.6667A6 3.2 0 0 1 18 7.6667Z", MATT = "M18 7.6667V8.6667C18 11.9747 15.308 14.6667 12 14.6667S6 11.9747 6 8.6667V7.6667A6 3.2 0 0 1 18 7.6667ZM16 7.6667A4 1.2 0 0 0 8 7.6667V8.6667C8 10.872 9.7947 12.6667 12 12.6667S16 10.872 16 8.6667Z";
const VAIT = "M12 16c-3.2173 0-6.2293 1.4373-8.2667 3.9427-.408.5013-.4867 1.1773-.208 1.764.2827.592.8627.96 1.516.96H18.9587c.6533 0 1.2333-.368 1.516-.96.2787-.5867.2-1.2627-.208-1.764-2.0373-2.5053-5.0507-3.9427-8.2667-3.9427Z", vien = (x) => `M${x} 20.6667H15.6667a1 1 0 0 0 0-2H${x}a1 1 0 0 0 0 2Z`;
// Mũ Fill Duo bo góc vành khi rời đầu; hai mũi nhọn của hình gốc (GOC) chỉ hiện lúc mũ đội ngay ngắn.
const GOC = "M6 6.8V8.0846L7.4705 7.2157V6.8ZM18 6.8V8L16.5295 7.2157V6.8Z";
const MUD = "M6 3V7.05C6 7.6 6.5 7.8 6.95 7.52L7.4705 7.2157C10.5098 5.5952 13.4903 5.5952 16.5295 7.2157L17.05 7.49C17.5 7.74 18 7.55 18 7.05V3C18 2.6306 17.7964 2.2914 17.4705 2.1176 13.8431.1835 10.1569.1835 6.5295 2.1176 6.2036 2.2914 6 2.6306 6 3Z";
const VAID = "M12 16C8.7827 16 5.7707 17.4373 3.7333 19.9427 3.3253 20.444 3.2467 21.12 3.5253 21.7067 3.808 22.2987 4.388 22.6667 5.0413 22.6667H18.9587C19.612 22.6667 20.192 22.2987 20.4747 21.7067 20.7533 21.12 20.6747 20.444 20.2667 19.9427 18.2293 17.4373 15.216 16 12 16Z";
/** Mũ: lệch (sang trái, nghiêng), nhấc khỏi đầu, chụp lại ngay ngắn lúc 660 ms; thẻ ngực nảy khi mũ chụp xuống. Mặt và vai đứng yên. */
export const mu = (lech, nghieng, nhac, nga) => ({
  mu: { o: "12 6", tx: `90L 0, 270G ${-lech}, 330L ${-lech}, 510O 0`, ty: `90O -.2, 270G .3, 330L .3, 510O ${-nhac}, 560L ${-nhac}, 660F 0, 710O .45, 850G 0`, r: `90O 2, 270G ${-nghieng}, 330L ${-nghieng}, 510O ${nga}, 560L ${nga}, 660F 0` },
  goc: { o: "12 6", up: "mu", op: "0L 1, 110S 0, 665L 0, 760S 1" },
  the: { o: "14.5 21.6667", ty: "665L 0, 770O -.8, 870F 0, 910O .15, 950G 0", tx: "665L 0, 770O -.9, 870F 0", r: "665L 0, 770O -5, 870F 0" },
});
export default {
  y: "Mũ phẫu thuật tuột lệch sang một bên hở trán, được nhấc hẳn khỏi đầu rồi chụp lại ngay ngắn, thẻ ngực nảy lên khi mũ đậu xuống",
  // Thu nhẹ và hạ cả người trong nhịp mũ lệch để có chỗ nhấc mũ.
  spec: spec(980, { root: { o: "12 22.6667", s: "330S .88, 580L .88, 930S 1", ty: "330S 1.2, 580L 1.2, 930S 0" }, ...mu(2, 16, 4.85, 3) }),
  ve: {
    outline: net("vai", VAI, 2) + net("the", THE, 2) + khoet(CHE, net("mat", MAT)) + net("mu", MU),
    "outline-duo": khoet(CHE, mang("mat", MAT, 2, 'opacity=".3"'), "n") + net("vai", VAI) + net("the", THE) + khoet(CHE, net("mat", MAT)) + net("mu", MU),
    fill: mang("mat", MATT, 1, 'fill-rule="evenodd"') + mang("mu", MUT) + khoet(den("the", vien(13)), mang("vai", VAIT, 2)),
    "fill-duo": mang("mat", DAUD, 2, 'opacity=".4"') + mang("vai", VAID, 2, 'opacity=".4"') + mang("mu", MUD) + mang("goc", GOC) + mang("the", vien(13)),
  },
};
