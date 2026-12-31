import { spec, net, khoet, track } from "./_dung.mjs";
import { netDen, khung, tai } from "./file.mjs";
import { tuiXach, duTui } from "./bag-user.mjs";
const CONG = "M19.6667 14.3333V21M23 17.6667H16.3333";
// Đầu nét đáy túi nằm đúng hướng chéo của dấu: bốn cánh càng chéo thì dấu càng nảy lên phải để khỏi quệt, sắp thẳng góc thì nép vào trái vì đầu phải chạm mép 18.
const DUR = 860, R = track("r", "140O -20, 170G -20, 390S 95, 440G 97, 550G 88.5, 690G 90", DUR), S = track("s", "140O .86, 170G .86, 345S 1.03, 395G 1.05, 440G 1.05, 570G .97, 710G 1", DUR);
const NHAC = track("ty", "200L 0, 320G .8667, 440L .8667, 610G 0", DUR);
const nay = khung(DUR, "19.6667 17.6667", undefined, (t) => {
  const r = tai(R, t), s = tai(S, t), g = (r * Math.PI) / 180, vuon = s * 3.3333 * Math.max(Math.abs(Math.cos(g)), Math.abs(Math.sin(g))) + 1 * s;
  return { r, s, tx: t < 1 || t > DUR - 1.5 ? 0 : Math.min(0.6, 23.84 - 19.6667 - vuon), ty: Math.min(-1.4 * Math.sin(2 * g) ** 2, -tai(NHAC, t)) };
}, [0.9, 2, DUR - 2, DUR - 1]);
delete nay.up;
const HO = netDen("cong", CONG, 5.6);
const ve = tuiXach({
  mep: ["19.6807 10.3347", 15.7427], ho: HO,
  nen: "M16.8893 6.3333H7.112C5.7293 6.3333 4.5747 7.3907 4.4547 8.7693L3.5853 18.7693C3.4493 20.3267 4.6773 21.6667 6.2413 21.6667H16.3333C16.3333 21.4148 16.1767 20.7584 15.8751 20.7096C14.4357 20.4768 13.3333 19.1677 13.3333 17.6667C13.3333 16.0099 14.6765 14.6667 16.3333 14.6667H16.6667V14.3333C16.6667 12.6765 18.0099 11.3333 19.6667 11.3333C19.9577 11.3333 19.574 9.0398 19.5453 8.7693C19.4267 7.3907 18.272 6.3333 16.8893 6.3333Z",
  to: "M16.6667,21v-.3333h-.3333c-1.6547,0-3-1.3453-3-3s1.3453-3,3-3h.3333v-.3333c0-1.6547,1.3453-3,3-3,.3987,0,.776,.0813,1.124,.2227l-.2507-2.8747c-.1667-1.9093-1.736-3.3493-3.652-3.3493H7.1107c-1.916,0-3.4867,1.44-3.652,3.3493l-.8693,10c-.0893,1.0213,.2573,2.04,.9493,2.796s1.6773,1.1893,2.7027,1.1893H17.1747c-.32-.4773-.508-1.0507-.508-1.6667Z",
  toD: "M16.89 5.3333C18.806 5.3333 20.374 6.7733 20.5407 8.6827L20.79 11.5507C20.4431 11.4105 20.0639 11.3333 19.6667 11.3333C18.0099 11.3333 16.6667 12.6765 16.6667 14.3333V14.6667H16.3333C14.6765 14.6667 13.3333 16.0099 13.3333 17.6667C13.3333 19.3235 14.6765 20.6667 16.3333 20.6667H16.6667V21C16.6667 21.6173 16.8531 22.1911 17.1728 22.668H6.242C5.2167 22.668 4.2313 22.2347 3.5393 21.4787C2.8473 20.7227 2.5007 19.704 2.59 18.6827L3.4593 8.6827C3.6247 6.7733 5.1953 5.3333 7.1113 5.3333H16.89Z",
}, (c) => net("cong", CONG, c));
// Dấu quay chéo góc lấn vào nền xám của Outline Duo: khoét thêm khoảng hở đi theo dấu, như box-plus.
ve["outline-duo"] = ve["outline-duo"].replace(/^<path[^>]*\/>/, (nen) => khoet(HO, nen, "n"));
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích túi văng quanh tay cầm làm quai chùng, đáy túi mềm quật theo sau rồi túi rơi về kéo quai căng",
  spec: spec(DUR, {
    cong: { ...nay, deu: 90 },
    ...duTui(230, { dai: 165, cong: "S" }),
  }, { tron: true }),
  ve,
};
