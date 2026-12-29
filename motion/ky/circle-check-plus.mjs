import { spec, net, mang, khoet } from "./_dung.mjs";
const VONG = "M16.2422 9.1543C16.2434 9.1025 16.25 9.0522 16.25 9C16.25 4.9961 13.004 1.75 9 1.75C4.996 1.75 1.75 4.9961 1.75 9C1.75 13.0039 4.996 16.25 9 16.25C9.3271 16.25 9.64611 16.2202 9.96091 16.1772";
const NEN = "M10.431 16.109c-.59.155-.792.141-1.431.141A7.25 7.25 0 1 1 16.25 9c0 .344.046.48 0 .812-.168.07-.299.03-.425-.039A2.25 2.25 0 0 0 12.5 11.75V12h-.25a2.25 2.25 0 0 0-1.751 3.663c.104.129.019.325-.068.446";
const DIA = "M9 1C4.589 1 1 4.589 1 9s3.589 8 8 8a8 8 0 0 0 2.864-.539A2.25 2.25 0 0 1 10 14.25c0-1.241 1.01-2.25 2.25-2.25h.25v-.25c0-1.241 1.01-2.25 2.25-2.25.903 0 1.678.538 2.036 1.308A8 8 0 0 0 17 9c0-4.411-3.589-8-8-8";
const TICH = "M5.75 9.25L8 11.75L12.25 6.25", CONG = "M14.75 11.75V16.75M17.25 14.25H12.25";
// Khe quanh dấu đi theo dấu; hẹp hơn 0,2 so với khe vẽ sẵn trong hình để mép lúc nghỉ không đổi.
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="4.3" stroke-linecap="round" d="${CONG}"/>`;
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.49" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
// Dấu to nhất lúc đang chéo góc (bốn đầu chỉ vào khoảng trống). Mép phải dấu chạm 18: giữ lùi vào trong 0,1 tới sát lúc hết.
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích vòng tròn lăn lùi lên góc trái, nét tích nảy theo trễ một nhịp rồi tất cả lăn về",
  spec: spec(860, {
    cong: { o: "14.75 14.25", deu: 90, r: "140O -24, 170G -24, 390S 95, 440G 97, 550G 88.5, 690G 90", s: "140O .86, 170G .86, 290S 1.18, 370G 1.04, 440G 1.04, 570G .97, 710G 1", tx: "140O -.1, 170G -.1, 270G -.55, 440G -.5, 570G -.2, 710G -.1, 854L -.1, 859L 0", ty: "140O .3, 170G .3, 270G -.1, 390G -.5, 440G -.5, 570G .1, 710G 0" },
    vong: { o: "9 9", tx: "200G 0, 380O -.92, 440G -.92, 600G .1, 740G 0", ty: "200G 0, 380O -.92, 440G -.92, 600G .1, 740G 0" },
    // Vòng tròn lăn thì chỉ nét tích cho thấy, nên nét tích xoay quanh tâm vòng, trễ hơn vòng một nhịp.
    tich: { o: "9 9", up: "vong", r: "235G 0, 425O -15, 470G -15, 640G 2.5, 780G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vong", VONG) + net("tich", TICH) + net("cong", CONG, 2),
    "outline-duo": khoet(HO, mang("vong", NEN, 2, 'opacity=".3"')) + net("vong", VONG) + net("tich", TICH) + net("cong", CONG),
    fill: khoet(HO + RANH, mang("vong", DIA)) + net("cong", CONG, 2),
    "fill-duo": khoet(HO, mang("vong", DIA, 2, 'opacity=".4"')) + net("tich", TICH) + net("cong", CONG),
  },
};
