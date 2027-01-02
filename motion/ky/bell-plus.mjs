import { spec, net, mang, khoet } from "./_dung.mjs";
const VO = "M12 2.3333C8.5027 2.3333 5.6667 5.1693 5.6667 8.6667V14.3333C5.6667 15.8067 4.4733 17 3 17H21C19.5267 17 18.3333 15.8067 18.3333 14.3333V12.3333", LAC = "M14 20.5124C13.6007 21.2024 12.8545 21.6667 12 21.6667C11.1455 21.6667 10.3993 21.2024 10 20.5124", CONG = "M18.3333 1.6667V8.3333M21.6667 5H15";
const NEN = "M12.7448 2.9844C12.2685 3.5154 12 4.2305 12 5C12 6.6569 13.3432 8 15 8H15.3333V8.3333C15.3333 9.9902 16.6765 11.3333 18.3333 11.3333V14.4175C18.3333 15.8908 19.5267 17.0841 21 17.0841H3C4.4733 17.0841 5.6667 15.8908 5.6667 14.4175V8.6667C5.6667 5.1693 8.5027 2.3333 12 2.3333C12.2598 2.3333 12.7448 2.2417 12.7448 2.9844Z";
const VOT = "M21 16c-.9187 0-1.6667-.748-1.6667-1.6667V8.6667C19.3333 4.6227 16.044 1.3333 12 1.3333a7.3413 7.3413 0 0 0-7.3333 7.3333v5.6667c0 .9187-.748 1.6667-1.6667 1.6667a1 1 0 0 0 0 2h18a1 1 0 0 0 0-2", LACT = "M10.4013 20a.6667.6667 0 0 0-.652.804C9.98 21.9 10.9067 22.6667 12.0013 22.6667s2.0213-.7667 2.252-1.8627a.6667.6667 0 0 0-.652-.804z";
// Khoảng hở 1,5 quanh dấu cộng đi theo dấu, chuông đu phía sau nên không bao giờ dính vào dấu ở một màu.
// Mảng đen thứ hai che chỗ hai nét khoét chồng nhau, nếu không khi dấu nghiêng nhẹ sẽ lộ một sợi mảnh.
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${CONG}"/><path data-part="cong" fill="#000" d="M15.3733 3.3333h5.92v5h-5.92zM14.6667 2.04h7.3333v5.3333h-7.3333z"/>`;
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích chuông đu nhẹ sang bên, quả lắc văng trễ theo sau rồi tắt dần",
  spec: spec(920, {
    cong: { o: "18.3333 5", deu: 90, r: "140O -17, 440G 97, 600G 90", s: "140O .84, 330O 1.16, 500G .98, 640G 1", tx: "140O .2667, 330O -.0667, 500G 0", ty: "140O -.1333, 330O .6, 500G 0" },
    vo: { o: "12 2.1333", r: "210L 0, 385O 7, 560S -4.5, 720S 1.8, 860S 0" },
    lac: { o: "12 2.1333", r: "230L 0, 450O 15, 630S -9, 780S 3.5, 900S 0" },
  }, { tron: true }),
  ve: {
    outline: net("vo", VO) + net("lac", LAC, 2) + net("cong", CONG, 2),
    "outline-duo": khoet(HO, mang("vo", NEN, 2, 'opacity=".3"')) + net("vo", VO) + net("lac", LAC) + net("cong", CONG),
    fill: khoet(HO, mang("vo", VOT)) + mang("lac", LACT, 2) + net("cong", CONG, 2),
    "fill-duo": khoet(HO, mang("vo", VOT, 2, 'opacity=".4"')) + mang("lac", LACT) + net("cong", CONG),
  },
};
