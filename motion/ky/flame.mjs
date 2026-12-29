import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Lửa mềm: hai vách trái, phải nối nhau ở đỉnh nhọn và ở đáy (chỗ nét nằm ngang) nên co giãn khác nhau mà không gãy nét.
// Ngả sang bên nào thì vách bên kia căng tròn ra, vách bên đó thẳng lại, cả ngọn cong như lưỡi lửa. Chân lửa đứng yên.
const PHAI = "M9 1.75C9 1.75 14.5 6.542 14.5 10.733C14.5 13.78 12.038 16.25 9 16.25", TRAI = "M9 1.75C9 1.75 3.5 6.542 3.5 10.733C3.5 13.78 5.962 16.25 9 16.25";
// Mảng mỗi vách lấn qua đường giữa 1 đơn vị, thon lại ở đỉnh và đáy.
const GIUA_P = "L8.2 13.5V6L9 1.75Z", GIUA_T = "L9.8 13.5V6L9 1.75Z";
const KHOI_P = "M9 1C9.176 1 9.352 1.062 9.493 1.185C9.728 1.389 15.25 6.252 15.25 10.733C15.25 14.188 12.446 17 9 17L8 14.5V5Z", KHOI_T = "M9 1C8.824 1 8.649 1.062 8.508 1.185C8.273 1.39 2.751 6.252 2.751 10.733C2.751 14.189 5.555 17 9 17L10 14.5V5Z";
const TRONG = "M9 16.25C10.519 16.25 11.75 15.015 11.75 13.491C11.75 11.395 9 9 9 9C9 9 6.25 11.396 6.25 13.491C6.25 15.015 7.481 16.25 9 16.25Z";
const LOI = "M9 15.5a2.77 2.77 0 0 1-2.762-2.769c0-1.822 2.037-3.65 2.27-3.852a.75.75 0 0 1 .985 0c.232.202 2.27 2.03 2.27 3.852A2.77 2.77 0 0 1 9.001 15.5Z";
const NGA = "170O 9, 440G -11, 660G 4, 860G 0"; // dương là ngả sang trái
const nets = () => net("trai", TRAI) + net("phai", PHAI), khoi = (c) => mang("trai", KHOI_T, c) + mang("phai", KHOI_P, c);
export default {
  y: "Lửa thụp xuống ngả một bên rồi liếm vọt lên uốn sang bên kia, lõi lửa vươn theo sau và ngả ngược lại, chân lửa đứng yên",
  spec: spec(960, {
    root: { o: "9 17", sy: "170O .81, 440G 1.05, 660G .96, 860G 1", sx: "170O 1.08, 440G .92, 660G 1.02, 860G 1" },
    trai: { o: "9 17", k: NGA, sx: "170O .9, 440G 1.1, 660G .975, 860G 1" },
    phai: { o: "9 17", k: NGA, sx: "170O 1.1, 440G .9, 660G 1.025, 860G 1" },
    trong: { o: "9 17", k: "210O -4, 520G 3.5, 740G -2, 920G 0", sy: "210O .92, 520G 1.13, 740G .96, 920G 1", sx: "210O 1.03, 520G .94, 740G 1.02, 920G 1" },
  }),
  ve: {
    outline: net("trong", TRONG, 2) + nets(),
    "outline-duo": mo(0.3, khoet(den("trong", TRONG), mang("trai", TRAI + GIUA_T, 2) + mang("phai", PHAI + GIUA_P, 2))) + net("trong", TRONG) + nets(),
    fill: khoet(den("trong", LOI), khoi()),
    "fill-duo": mo(0.4, khoi(2)) + mang("trong", LOI),
  },
};
