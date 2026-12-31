import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Lửa mềm: hai vách trái, phải nối nhau ở đỉnh nhọn và ở đáy (chỗ nét nằm ngang) nên co giãn khác nhau mà không gãy nét.
// Ngả sang bên nào thì vách bên kia căng tròn ra, vách bên đó thẳng lại, cả ngọn cong như lưỡi lửa. Chân lửa đứng yên.
const PHAI = "M12 2.3333C12 2.3333 19.3333 8.7227 19.3333 14.3107C19.3333 18.3733 16.0507 21.6667 12 21.6667", TRAI = "M12 2.3333C12 2.3333 4.6667 8.7227 4.6667 14.3107C4.6667 18.3733 7.9493 21.6667 12 21.6667";
// Mảng mỗi vách lấn qua đường giữa 1 đơn vị, thon lại ở đỉnh và đáy.
const GIUA_P = "L10.9333 18V8L12 2.3333Z", GIUA_T = "L13.0667 18V8L12 2.3333Z";
const KHOI_P = "M12 1.3333C12.2347 1.3333 12.4693 1.416 12.6573 1.58C12.9707 1.852 20.3333 8.336 20.3333 14.3107C20.3333 18.9173 16.5947 22.6667 12 22.6667L10.6667 19.3333V6.6667Z", KHOI_T = "M12 1.3333C11.7653 1.3333 11.532 1.416 11.344 1.58C11.0307 1.8533 3.668 8.336 3.668 14.3107C3.668 18.9187 7.4067 22.6667 12 22.6667L13.3333 19.3333V6.6667Z";
const TRONG = "M12 21.6667C14.0253 21.6667 15.6667 20.02 15.6667 17.988C15.6667 15.1933 12 12 12 12C12 12 8.3333 15.1947 8.3333 17.988C8.3333 20.02 9.9747 21.6667 12 21.6667Z";
const LOI = "M12 20.6667a3.6933 3.6933 0 0 1-3.6827-3.692c0-2.4293 2.716-4.8667 3.0267-5.136a1 1 0 0 1 1.3133 0c.3093.2693 3.0267 2.7067 3.0267 5.136A3.6933 3.6933 0 0 1 12.0013 20.6667Z";
const NGA = "130G 5, 390G -12, 610G 4, 810G 0"; // dương là ngả sang trái
const nets = () => net("trai", TRAI) + net("phai", PHAI), khoi = (c) => mang("trai", KHOI_T, c) + mang("phai", KHOI_P, c);
export default {
  y: "Lửa hơi thụp xuống ngả một bên rồi liếm vọt lên uốn sang bên kia, lõi lửa vươn theo sau và ngả ngược lại, chân lửa đứng yên",
  spec: spec(900, {
    root: { o: "12 22.6667", sy: "130G .9, 390G 1.055, 610G .97, 810G 1", sx: "130G 1.04, 390G .9, 610G 1.02, 810G 1" },
    trai: { o: "12 22.6667", k: NGA, sx: "130G .985, 390G 1.02, 610G .985, 810G 1" },
    phai: { o: "12 22.6667", k: NGA, sx: "130G 1.015, 390G .98, 610G 1.015, 810G 1" },
    trong: { o: "12 22.6667", k: "170G -4, 300G -3, 480G 3, 680G -2, 860G 0", sy: "170G .97, 460G 1.17, 680G .95, 860G 1", sx: "170G 1.01, 380G .88, 480G .9, 680G 1.01, 860G 1" },
  }),
  ve: {
    outline: net("trong", TRONG, 2) + nets(),
    "outline-duo": mo(0.3, khoet(den("trong", TRONG), mang("trai", TRAI + GIUA_T, 2) + mang("phai", PHAI + GIUA_P, 2))) + net("trong", TRONG) + nets(),
    fill: khoet(den("trong", LOI), khoi()),
    "fill-duo": mo(0.4, khoi(2)) + mang("trong", LOI),
  },
};
