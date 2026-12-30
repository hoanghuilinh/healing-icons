import { spec, net, khoet, track } from "./_dung.mjs";
import { netDen, khung, tai } from "./file.mjs";
import { tuiXach, duTui } from "./bag-user.mjs";
const CONG = "M14.75 10.75V15.75M17.25 13.25H12.25";
// Đầu nét đáy túi nằm đúng hướng chéo của dấu: bốn cánh càng chéo thì dấu càng nảy lên phải để khỏi quệt, sắp thẳng góc thì nép vào trái vì đầu phải chạm mép 18.
const DUR = 860, R = track("r", "140O -20, 170G -20, 390S 95, 440G 97, 550G 88.5, 690G 90", DUR), S = track("s", "140O .86, 170G .86, 345S 1.03, 395G 1.05, 440G 1.05, 570G .97, 710G 1", DUR);
const NHAC = track("ty", "200L 0, 320G .65, 440L .65, 610G 0", DUR);
const nay = khung(DUR, "14.75 13.25", undefined, (t) => {
  const r = tai(R, t), s = tai(S, t), g = (r * Math.PI) / 180, vuon = s * 2.5 * Math.max(Math.abs(Math.cos(g)), Math.abs(Math.sin(g))) + 0.75 * s;
  return { r, s, tx: t < 1 || t > DUR - 1.5 ? 0 : Math.min(0.45, 17.88 - 14.75 - vuon), ty: Math.min(-1.05 * Math.sin(2 * g) ** 2, -tai(NHAC, t)) };
}, [0.9, 2, DUR - 2, DUR - 1]);
delete nay.up;
const HO = netDen("cong", CONG, 4.2);
const ve = tuiXach({
  mep: ["14.7605 7.751", 11.807], ho: HO,
  nen: "M12.667 4.75H5.334C4.297 4.75 3.431 5.543 3.341 6.577L2.689 14.077C2.587 15.245 3.508 16.25 4.681 16.25H12.25C12.25 16.0611 12.1325 15.5688 11.9063 15.5322C10.8268 15.3576 10 14.3758 10 13.25C10 12.0074 11.0074 11 12.25 11H12.5V10.75C12.5 9.50736 13.5074 8.5 14.75 8.5C14.9683 8.5 14.6805 6.77983 14.659 6.577C14.57 5.543 13.704 4.75 12.667 4.75Z",
  to: "M12.5,15.75v-.25h-.25c-1.241,0-2.25-1.009-2.25-2.25s1.009-2.25,2.25-2.25h.25v-.25c0-1.241,1.009-2.25,2.25-2.25,.299,0,.582,.061,.843,.167l-.188-2.156c-.125-1.432-1.302-2.512-2.739-2.512H5.333c-1.437,0-2.615,1.08-2.739,2.512l-.652,7.5c-.067,.766,.193,1.53,.712,2.097s1.258,.892,2.027,.892H12.881c-.24-.358-.381-.788-.381-1.25Z",
  toD: "M12.6675 4C14.1045 4 15.2805 5.08 15.4055 6.512L15.5925 8.66304C15.3323 8.55789 15.0479 8.5 14.75 8.5C13.5074 8.5 12.5 9.50736 12.5 10.75V11H12.25C11.0074 11 10 12.0074 10 13.25C10 14.4926 11.0074 15.5 12.25 15.5H12.5V15.75C12.5 16.213 12.6398 16.6433 12.8796 17.001H4.6815C3.9125 17.001 3.1735 16.676 2.6545 16.109C2.1355 15.542 1.8755 14.778 1.9425 14.012L2.5945 6.512C2.7185 5.08 3.8965 4 5.3335 4H12.6675Z",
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
