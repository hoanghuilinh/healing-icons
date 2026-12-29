import { spec, net, mang, mo } from "./_dung.mjs";
// Một sợi dây uốn chia ba khúc: vòng trên, lưỡi trong, vòng ngoài. Chỗ nối nằm trên đoạn thẳng đứng, nên các khúc trượt so với nhau mà dây vẫn liền, nét không mỏng.
// Lưỡi trong và vòng ngoài không bao giờ xuống thấp hơn vòng trên quá 0,05: thấp hơn là hở chỗ nối.
const TREN = "M10.75 7.6V4.75a3 3 0 0 0-6 0V7.6", TRONG = "M7.75 5v6.75a1.5 1.5 0 0 0 3 0V7.5", NGOAI = "M4.75 7.5v4.25a4.5 4.5 0 0 0 9 0V5";
// Bản đặc dùng đúng đường cong bậc ba của file gốc để mép trùng từng điểm ảnh.
const TRENT = "M11.5 7.8V4.75c0-2.068-1.682-3.75-3.75-3.75S4 2.682 4 4.75V7.8h1.5V4.75c0-1.241 1.009-2.25 2.25-2.25S10 3.509 10 4.75V7.8z", TRONGT = "M10 7.5v4.25c0 .414-.336.75-.75.75s-.75-.336-.75-.75V5c0-.414-.336-.75-.75-.75S7 4.586 7 5v6.75c0 1.241 1.009 2.25 2.25 2.25s2.25-1.009 2.25-2.25V7.5z", NGOAIT = "M4 7.5v4.25C4 14.645 6.355 17 9.25 17s5.25-2.355 5.25-5.25V5c0-.414-.336-.75-.75-.75S13 4.586 13 5v6.75c0 2.068-1.682 3.75-3.75 3.75S5.5 13.818 5.5 11.75V7.5z";
const day = net("tren", TREN).replace('linecap="round"', 'linecap="butt"') + net("trong", TRONG) + net("ngoai", NGOAI);
const khoi = (c) => mang("tren", TRENT, c) + mang("trong", TRONGT, c) + mang("ngoai", NGOAIT, c);
export default {
  y: "Kẹp ngả ra co lại lấy đà rồi xỏ mạnh xuống giấy, vòng trên dồn theo, lưỡi trong tới trễ hơn, dây nẩy lại như lò xo rồi yên",
  spec: spec(900, {
    root: { o: "9 9", r: "160G -7, 330F 10, 420L 10, 600G -2, 780G 0", tx: "160G .6, 330F -1.1, 420L -1.1, 600G .2, 780G 0" },
    ngoai: { o: "9 9", ty: "160G -.8, 330F .9, 420L .9, 600G -.35, 780G 0" },
    tren: { o: "9 9", ty: "160G 0, 345F 1.7, 430L 1.7, 600G -.1, 760G 0" },
    trong: { o: "9 9", ty: "160G -.6, 340F 1.05, 425O 1.3, 600G -.8, 800G 0" },
  }, { tron: true }),
  ve: { outline: day, "outline-duo": day, fill: khoi(1), "fill-duo": mo(0.4, khoi(2)) },
};
