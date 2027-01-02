import { phongO, gon, cheo } from "./window-expand-bottom-right.mjs";
// ===== Tảng đá lăn: ô bo tròn nên lăn được, góc chỉ nhô hơn cạnh 0,4 =====
/** di: ô lăn vào mỗi trục; lan: góc lăn; khung: mảnh khung bị húc ra mỗi trục. */
export const lanDa = (dur, { di, lan, khung, ...c }) => phongO(dur, [-1, -1], { ...c, o: { ...cheo(di, [-1, -1]), r: lan }, khung: cheo(khung, [-1, -1]) });
export default {
  y: "Tảng đá lăn đuổi: mũi tên nhác thấy tảng đá rục rịch thì vọt chạy trước tới góc phòng, tảng đá lộc cộc lăn một phần tư vòng theo sau, dồn mũi tên kẹt cứng vào góc làm mảnh khung bật ra, rồi đá lăn ngược về chỗ, lúc lắc một cái mới yên",
  ...gon(lanDa(940, {
    di: "130S -.55, 170L -.55, 420S 3.2, 510L 3.2, 740S -.3, 880S 0", lan: "130S 11, 170L 11, 420S -90, 510L -90, 740S 9, 880S 0",
    khung: "245L 0, 300O .5, 385L .5, 460O 1.9, 520L 1.9, 690S -.3, 820S 0",
    ten: { mui: "120S -.6, 150L -.6, 270O 2.4, 380L 2.4, 450O 4.4, 520L 4.4, 740S -.35, 880S 0", duoi: "120S -.5, 155L -.5, 300O 2.4, 520L 2.4, 760S -.35, 890S 0", cup: "150L 0, 270O -4, 390L -4, 460O 8, 520L 8, 700S 0" },
  })),
};
