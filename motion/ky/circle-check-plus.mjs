import { spec, net, mang, khoet } from "./_dung.mjs";
const VONG = "M21.6563 12.2057C21.6579 12.1367 21.6667 12.0696 21.6667 12C21.6667 6.6615 17.3387 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6615 2.3333 12C2.3333 17.3385 6.6613 21.6667 12 21.6667C12.4361 21.6667 12.8615 21.6269 13.2812 21.5696";
const NEN = "M13.908 21.4787c-.7867.2067-1.056.188-1.908.188A9.6667 9.6667 0 1 1 21.6667 12c0 .4587.0613.64 0 1.0827-.224.0933-.3987.04-.5667-.052A3 3 0 0 0 16.6667 15.6667V16h-.3333a3 3 0 0 0-2.3347 4.884c.1387.172.0253.4333-.0907.5947";
const DIA = "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667a10.6667 10.6667 0 0 0 3.8187-.7187A3 3 0 0 1 13.3333 19c0-1.6547 1.3467-3 3-3h.3333v-.3333c0-1.6547 1.3467-3 3-3 1.204 0 2.2373.7173 2.7147 1.744A10.6667 10.6667 0 0 0 22.6667 12c0-5.8813-4.7853-10.6667-10.6667-10.6667";
const TICH = "M7.6667 12.3333L10.6667 15.6667L16.3333 8.3333", CONG = "M19.6667 15.6667V22.3333M23 19H16.3333";
// Khe quanh dấu đi theo dấu; hẹp hơn 0,2 so với khe vẽ sẵn trong hình để mép lúc nghỉ không đổi.
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="5.7333" stroke-linecap="round" d="${CONG}"/>`;
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.9867" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
// Dấu to nhất lúc đang chéo góc (bốn đầu chỉ vào khoảng trống). Mép phải dấu chạm 24: giữ lùi vào trong 0,1 tới sát lúc hết.
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích vòng tròn lăn lùi lên góc trái, nét tích nảy theo trễ một nhịp rồi tất cả lăn về",
  spec: spec(860, {
    cong: { o: "19.6667 19", deu: 90, r: "140O -24, 170G -24, 390S 95, 440G 97, 550G 88.5, 690G 90", s: "140O .86, 170G .86, 290S 1.18, 370G 1.04, 440G 1.04, 570G .97, 710G 1", tx: "140O -.1333, 170G -.1333, 270G -.7333, 440G -.6667, 570G -.2667, 710G -.1333, 854L -.1333, 859L 0", ty: "140O .4, 170G .4, 270G -.1333, 390G -.6667, 440G -.6667, 570G .1333, 710G 0" },
    vong: { o: "12 12", tx: "216G 0, 388O -1.2267, 440G -1.2267, 600G .1333, 740G 0", ty: "216G 0, 388O -1.2267, 440G -1.2267, 600G .1333, 740G 0" },
    // Vòng tròn lăn thì chỉ nét tích cho thấy, nên nét tích xoay quanh tâm vòng, trễ hơn vòng một nhịp.
    tich: { o: "12 12", up: "vong", r: "250G 0, 430O -15, 470G -15, 640G 2.5, 780G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vong", VONG) + net("tich", TICH) + net("cong", CONG, 2),
    "outline-duo": khoet(HO, mang("vong", NEN, 2, 'opacity=".3"')) + net("vong", VONG) + net("tich", TICH) + net("cong", CONG),
    fill: khoet(HO + RANH, mang("vong", DIA)) + net("cong", CONG, 2),
    "fill-duo": khoet(HO, mang("vong", DIA, 2, 'opacity=".4"')) + net("tich", TICH) + net("cong", CONG),
  },
};
