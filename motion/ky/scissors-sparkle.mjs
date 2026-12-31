import { spec, net, mang } from "./_dung.mjs";
import keo from "./scissors.mjs";
const DOM = "m21.5427 16.01-1.6827-.5733-.5613-1.6933c-.1827-.5467-1.0827-.5467-1.2653 0l-.5613 1.6933-1.6827.5733c-.272.08-.456.3467-.456.6267 0 .2933.184.5467.456.64l1.6827.56.5613 1.7067c.0907.2667.3467.4533.6333.4533s.5413-.1867.6333-.4533l.5613-1.7067 1.6827-.56c.272-.0933.456-.3467.456-.64 0-.28-.1853-.5467-.4573-.6267Z";
const VACH = "M18.018 10.3333H21.6667", CANH = "M5.3333 10.3333H12.3333", VONG = "M5.3333 10.3333C6.9907 10.3333 8.3333 8.9907 8.3333 7.3333C8.3333 5.676 6.9907 4.3333 5.3333 4.3333C3.676 4.3333 2.3333 5.676 2.3333 7.3333C2.3333 8.9907 3.676 10.3333 5.3333 10.3333Z", LUOI = "M7.212 15.5453L18.6667 4", VONG2 = "M9.3333 20.6667C10.9907 20.6667 12.3333 19.324 12.3333 17.6667C12.3333 16.0093 10.9907 14.6667 9.3333 14.6667C7.676 14.6667 6.3333 16.0093 6.3333 17.6667C6.3333 19.324 7.676 20.6667 9.3333 20.6667Z";
const motMau = (s) => s.replace(/data-color="color-2" /g, "").replace(/style="(fill|stroke):var\(--hi-c2,currentColor\)"/g, '$1="currentColor"');
// Kéo như scissors.mjs, ở đây cả kéo một màu, chỉ đốm sáng mang màu 2. Đốm loé đúng lúc lưỡi khép, văng xuống khoảng trống bên dưới để không chạm mẩu giấy đang gập.
export default {
  y: "Kéo lùi ra há rộng còn đốm sáng thu nhỏ lại, kéo lao tới cắt phập một nhát, đốm loé bùng xoay một phần tư vòng ngay dưới đường cắt, mẩu giấy gập xuống rồi bật lên",
  spec: spec(860, {
    keo: { o: "12.36 10.3333", tx: "190G -1.6, 320F 1.3333, 420G 1.3333, 620G -.2, 760G 0" },
    a: { o: "12.36 10.3333", up: "keo", r: "190G 18, 320F 6, 420G 6, 620G -1.5, 760G 0" },
    b: { o: "12.36 10.3333", up: "keo", r: "190G -20, 320F 24, 420G 24, 620G -2.5, 760G 0" },
    vach: { o: "21.6667 10.3333", r: "317L 0, 375O -22, 430G -22, 610G 6, 760G 0", ty: "317L 0, 375O .8667, 430G .8667, 610G -.2, 760G 0" },
    dom: { o: "18.6667 16.6467", deu: 90, r: "180O -24, 290L -24, 480S 97, 640G 88.5, 780G 90", s: "180O .5, 290L .5, 360F 1, 450O 1.3, 500G 1.3, 660G .93, 800G 1", tx: "290L 0, 450O -.2667, 500G -.2667, 660G 0", ty: "290L 0, 450O 2.2667, 500G 2.2667, 660G -.2, 800G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vach", VACH) + net("a", CANH) + net("a", VONG) + net("b", LUOI) + net("b", VONG2) + mang("dom", DOM, 2),
    "outline-duo": keo.ve["outline-duo"] + mang("dom", DOM),
    fill: motMau(keo.ve.fill) + mang("dom", DOM, 2),
    "fill-duo": keo.ve["fill-duo"] + mang("dom", DOM),
  },
};
