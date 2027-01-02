import { spec, net, mang, khoet } from "./_dung.mjs";
const VONG = "M12 21.6667C17.3388 21.6667 21.6667 17.3388 21.6667 12C21.6667 6.6613 17.3388 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 17.3388 6.6613 21.6667 12 21.6667Z", DIA = "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z";
const CONG = "M7.6667 12H16.3333M12 7.6667V16.3333";
const RANH = `<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${CONG}"/>`;
export default {
  y: "Dấu cộng thu lại vặn ngược lấy đà, rồi xoay bật to ra một phần tư vòng đẩy vòng tròn nới theo, cả hai khớp về chỗ",
  spec: spec(840, {
    vong: { o: "12 12", s: "170S .94, 250L .935, 450O 1.1, 640G .985, 780G 1" },
    cong: { o: "12 12", deu: 90, r: "170S -18, 235L -20, 430S 98, 610G 90", s: "170S .84, 235L .82, 400S 1.2, 450L 1.2, 640G .98, 780G 1" },
  }),
  ve: {
    outline: net("vong", VONG) + net("cong", CONG, 2),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + net("cong", CONG),
    fill: khoet(RANH, mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + net("cong", CONG),
  },
};
