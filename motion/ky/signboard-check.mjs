import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Bảng gấp hai tấm: "mat" là tấm trước (xiên quanh mép trên, cạnh ngang vẫn nằm ngang), "chan" là chân sau (xoay quanh bản lề ở đỉnh trái).
const TICH = "M8.25 8L9.5 9.5L12 5.75", TICHF = "M8.25 8L9.5 9.499L12 5.75";
const MATT = "M4.02071 2.92503C3.9671 2.70166 4.01881 2.46605 4.16103 2.28566C4.30325 2.10527 4.52029 2 4.75 2H13.25C13.5968 2 13.8984 2.23776 13.9793 2.57497L16.9793 15.075C17.076 15.4777 16.8278 15.8826 16.425 15.9793C16.0223 16.0759 15.6174 15.8278 15.5207 15.425L14.9387 13H7.9813L8.47929 15.075C8.57596 15.4778 8.3278 15.8826 7.92503 15.9793C7.52225 16.076 7.11737 15.8278 7.02071 15.425Z";
const CHAND = "M9.5 12L7.3 2.8L4.02071 2.92503C3.9671 2.70166 4.01881 2.46605 4.16103 2.28566C4.30325 2.10527 4.52029 2 4.75 2H4.7659C4.42059 1.99234 4.1046 2.22543 4.02071 2.57496L1.02071 15.075C.92404 15.4777 1.17219 15.8826 1.57497 15.9793C1.97775 16.0759 2.38262 15.8278 2.47929 15.425L3.3013 12H9.5Z";
const chan = (c) => net("chan", "M4.25 12.25H2.47", c) + net("chan", "M1.75 15.25L4.75 2.75", c);
const mat = net("mat", "M15.53 12.25H7.03") + net("mat", "M7.75 15.25L4.75 2.75H13.25L16.25 15.25");
export default {
  y: "Nét tích rút đuôi rồi quất mạnh lên mặt bảng, bảng chữ A bị ấn bè hai chân ra và hạ thấp, rồi khép chân đứng lại",
  spec: spec(860, {
    root: { o: "9 16", sy: "265L 1, 415S .9, 455L .9, 625G 1.02, 760G 1" },
    mat: { o: "4.75 2.75", k: "265L 0, 415S 4.3, 455L 4.3, 625G -1.2, 760G 0" },
    chan: { o: "4.75 2.75", r: "265L 0, 415S 4.3, 455L 4.3, 625G -1.2, 760G 0" },
    tich: { o: "9.5 9.5", up: "mat", d: "150O .24, 205L .24, 370O 0", r: "150O 9, 205G 9, 370O -7, 440G -7, 610G 1.5, 750G 0", s: "150O .88, 205L .88, 370O 1.06, 440G 1.06, 610G .98, 750G 1", tx: "205L 0, 370O .25, 440G .25, 610G 0", ty: "150O -.9, 235F .9, 370O .1, 610G 0" },
  }, { tron: true }),
  ve: {
    outline: chan(2) + mat + net("tich", TICH, 2),
    "outline-duo": mang("mat", "M4.75269 2.75H13.2547L15.5219 12.25H7.0469Z", 2, 'opacity=".3"') + chan(1) + mat + net("tich", TICH),
    fill: khoet(netDen("tich", TICHF), mang("mat", MATT) + chan(1)),
    "fill-duo": khoet(den("mat", MATT), mang("chan", CHAND)) + mo(0.4, mang("mat", MATT, 2)) + net("tich", TICH),
  },
};
