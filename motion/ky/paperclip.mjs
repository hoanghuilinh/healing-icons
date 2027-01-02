import { spec, net, mang, mo } from "./_dung.mjs";
// Một sợi dây uốn chia ba khúc: vòng trên, lưỡi trong, vòng ngoài. Chỗ nối nằm trên đoạn thẳng đứng, nên các khúc trượt so với nhau mà dây vẫn liền, nét không mỏng.
// Lưỡi trong và vòng ngoài không bao giờ xuống thấp hơn vòng trên quá 0,05: thấp hơn là hở chỗ nối.
const TREN = "M14.3333 10.1333V6.3333a4 4 0 0 0-8 0V10.1333", TRONG = "M10.3333 6.6667v9a2 2 0 0 0 4 0V10", NGOAI = "M6.3333 10v5.6667a6 6 0 0 0 12 0V6.6667";
// Bản đặc dùng đúng đường cong bậc ba của file gốc để mép trùng từng điểm ảnh.
const TRENT = "M15.3333 10.4V6.3333c0-2.7573-2.2427-5-5-5S5.3333 3.576 5.3333 6.3333V10.4h2V6.3333c0-1.6547 1.3453-3 3-3S13.3333 4.6787 13.3333 6.3333V10.4z", TRONGT = "M13.3333 10v5.6667c0 .552-.448 1-1 1s-1-.448-1-1V6.6667c0-.552-.448-1-1-1S9.3333 6.1147 9.3333 6.6667v9c0 1.6547 1.3453 3 3 3s3-1.3453 3-3V10z", NGOAIT = "M5.3333 10v5.6667C5.3333 19.5267 8.4733 22.6667 12.3333 22.6667s7-3.14 7-7V6.6667c0-.552-.448-1-1-1S17.3333 6.1147 17.3333 6.6667v9c0 2.7573-2.2427 5-5 5S7.3333 18.424 7.3333 15.6667V10z";
const day = net("tren", TREN).replace('linecap="round"', 'linecap="butt"') + net("trong", TRONG) + net("ngoai", NGOAI);
const khoi = (c) => mang("tren", TRENT, c) + mang("trong", TRONGT, c) + mang("ngoai", NGOAIT, c);
export default {
  y: "Kẹp ngả ra co lại lấy đà rồi xỏ mạnh xuống giấy, vòng trên dồn theo, lưỡi trong tới trễ hơn, dây nẩy lại như lò xo rồi yên",
  spec: spec(900, {
    root: { o: "12 12", r: "130S -2.5, 205S -3.4, 330F 10, 420L 10, 600G -2, 780G 0", tx: "130S .3, 205S .4, 330F -1.4667, 420L -1.4667, 600G .2667, 780G 0" },
    ngoai: { o: "12 12", ty: "130S -.4, 205S -.55, 330F 1.2, 420L 1.2, 600G -.4667, 780G 0" },
    tren: { o: "12 12", ty: "160G 0, 345F 2.2667, 430L 2.2667, 600G -.1333, 760G 0" },
    trong: { o: "12 12", ty: "130S -.3, 205S -.4, 340F 1.4, 425O 1.7333, 600G -1.0667, 800G 0" },
  }, { tron: true }),
  ve: { outline: day, "outline-duo": day, fill: khoi(1), "fill-duo": mo(0.4, khoi(2)) },
};
