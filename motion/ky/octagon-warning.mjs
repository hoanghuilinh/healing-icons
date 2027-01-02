import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { VIEN, TAM } from "./octagon-check.mjs";
// ===== Biển tám cạnh là bánh xe, dấu than là cái chèn bánh =====
const THAN = "M12 7.2467V12.6667", CHAM = "M12 17.8893C11.264 17.8893 10.6667 17.2907 10.6667 16.556 10.6667 15.8213 11.264 15.2227 12 15.2227 12.736 15.2227 13.3333 15.8213 13.3333 16.556 13.3333 17.2907 12.736 17.8893 12 17.8893Z";
/** banh: mốc vành (r dừng ở bội số 45); than, cham: mốc thân và chấm của dấu than, cùng ngả quanh đầu trên. Lúc nghỉ chấm cách lòng đáy vành 2,1. */
export const chenBanh = (dur, { banh, than, cham }) => {
  const ruot = (c) => net("than", THAN, c) + mang("cham", CHAM, c);
  return {
    spec: spec(dur, { banh: { o: "12 12", deu: 45, ...banh }, than: { o: "12 6", ...than }, cham: { o: "12 6", ...cham } }, { tron: true }),
    ve: { outline: net("banh", VIEN) + ruot(2), "outline-duo": mang("banh", VIEN, 2, 'opacity=".3"') + net("banh", VIEN) + ruot(1), fill: khoet(netDen("than", THAN) + den("cham", CHAM), mang("banh", TAM)), "fill-duo": mang("banh", TAM, 2, 'opacity=".4"') + ruot(1) },
  };
};
export default {
  y: "Chèn bánh: biển tám cạnh là bánh xe, lùi một chút rồi quay nhanh dần sang phải, dấu than nhảy lên rồi giáng xuống lòng vành phanh khựng lại đúng một phần tư vòng, bánh chồm tới, chân dấu than bị lôi lệch, rồi cả hai dội về đứng yên",
  ...chenBanh(900, {
    banh: { r: "130S -13, 160L -13, 250S 6, 340L 46, 430L 90, 480O 99, 600S 87, 730S 91, 840S 90", tx: "130S -.9, 160L -.9, 430S .3, 490O 1.1, 620S -.35, 770S 0" },
    than: { tx: "130S -.5, 160L -.5, 430S .3, 490O 1, 620S -.3, 770S 0", ty: "130S .3, 160L .3, 325O -1.3, 350L -1.3, 430F 1.25, 465O 1.7, 600S .3, 760S 0", r: "425L 0, 490O 8, 620S -3, 770S 0" },
    cham: { tx: "130S -.5, 160L -.5, 430S .3, 490O 1, 620S -.3, 770S 0", ty: "130S .2, 160L .2, 325O -1.5, 350L -1.5, 430F 1.25, 470L 1.25, 600S -.3, 760S 0", r: "425L 0, 490O 8, 620S -3, 770S 0" },
  }),
};
