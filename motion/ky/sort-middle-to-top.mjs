import { dayThung, veThung } from "./sort-middle-to-bottom.mjs";
// ===== sort-middle-to-top: cùng sợi dây soi gương; đầu dây bên trái là lưỡi câu thả xuống móc dòng dưới cùng. Sóng dương ở dòng giữa là võng xuống. =====
export const HINH = {
  ray: "M3 12H17.5c1.9333 0 3.5-1.5667 3.5-3.5h0c0-1.9333-1.5667-3.5-3.5-3.5h-5.1667", mui: "M15.3333 8 12.3333 5 15.3333 2", nen: "M2.6667 5.3333H17.6667C19.5076 5.3333 21 6.8257 21 8.6667V8.6667C21 10.5076 19.5076 12 17.6667 12H2.6667V5.3333Z", gach: "M3 5H8.3333", dong: "M3 19H21",
  to: "M3 13H17.5c2.4813 0 4.5-2.0187 4.5-4.5s-2.0187-4.5-4.5-4.5h-2.752l1.2933-1.2933c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3 3c-.3907.3907-.3907 1.024 0 1.4147l3 3c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.2933-1.2933h2.752c1.3787 0 2.5 1.1213 2.5 2.5s-1.1213 2.5-2.5 2.5H3c-.552 0-1 .448-1 1s.448 1 1 1Z",
};
const B = dayThung(1050, {
  cao: "10S 3.7, 14L 3.7, 24S -1.6, 31L -1.6, 46S 0", duoi: "14L 0, 25S 5, 31L 5, 47S 0", mui: "10S .9, 14L .9, 24S -1.3, 31L -1.3, 46S 0", cong: "10S -.7, 14L -.7, 24S .6, 31L .6, 46S 0",
  gach: { o: "8.3333 5", tx: "20L 0, 26O -.9, 32L -.9, 46S 0" },
  dong: { o: "12 19", ty: "15L 0, 26S -4, 29L -4, 37F 0, 42O -.9, 47F 0", r: "15L 0, 20S 5, 26S 0, 29L 0, 33S -3, 37F 0" },
});
export default {
  y: "Móc câu: đầu dây bên trái thõng xuống sát dòng dưới cùng, mũi tên giật kéo dây lên làm dòng giữa ngắn lại, dòng dưới bị hút nhấc theo lên cao, rồi tuột ra rơi bịch xuống đáy nẩy một cái",
  spec: B.spec, ve: veThung(B.nac, -1, HINH),
};
