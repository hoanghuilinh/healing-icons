import { spec, net, mang, khoet } from "./_dung.mjs";
const VONG = "M12 21.6667C17.3388 21.6667 21.6667 17.3388 21.6667 12C21.6667 6.6613 17.3388 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 17.3388 6.6613 21.6667 12 21.6667Z", DIA = "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z";
const TICH = "M7.6667 12.3333L10.6667 15.6667L16.3333 8.3333";
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.9867" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
// Nét tích chỉ rút khoảng một phần mười (vẫn là dấu tích, rút nửa thì thành hình trái tim) rồi vẽ ra, nên mặt vòng không lúc nào trống trơn.
// Rãnh ở Fill rộng 1,49: ở 1,5 trình duyệt làm tròn mép mặt nạ lệch hình gốc vài điểm ảnh.
export default {
  y: "Nét tích co ngọn, ngả ra sau lấy đà rồi quất ra hết nét, vòng tròn thu lại và bật nở đúng lúc nét tới đích",
  spec: spec(800, {
    vong: { o: "12 12", s: "150S .955, 285S .945, 410O 1.1, 610G .985, 750G 1" },
    tich: { o: "10.6667 15.6667", d: "130S .09, 190S .11, 320S 0", r: "130S -9, 190S -11, 320S 3, 550G 0", s: "150S .9, 320S 1, 415O 1.17, 610G .98, 750G 1", tx: "165L 0, 320S -.2, 400O -.4667, 610G 0", ty: "165L 0, 320S .1333, 400O .3333, 610G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vong", VONG) + net("tich", TICH, 2),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + net("tich", TICH),
    fill: khoet(RANH, mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + net("tich", TICH),
  },
};
