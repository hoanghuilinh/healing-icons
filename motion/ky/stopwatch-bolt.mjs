import { spec, net, mang, khoet, den } from "./_dung.mjs";
const SET = "M12.8889 13.6667L9.3333 13.6667L12.3333 9L11.1111 13L14.6667 13L11.6667 17.6667Z";
const SETT = "M15.5067 13.5413l-3 4.6667a1 1 0 0 1-1.796-.8333L11.5373 14.6667H9.3333a1 1 0 0 1-.84-1.5413l3-4.6667a1 1 0 0 1 1.7973.8333L12.4613 12H14.6667a1 1 0 0 1 .84 1.5413";
const MAT = "M12 5a8.3333 8.3333 0 1 0 0 16.6667a8.3333 8.3333 0 1 0 0-16.6667", MATT = "M12 4a9.3333 9.3333 0 1 0 0 18.6667a9.3333 9.3333 0 1 0 0-18.6667", MATF = "M11 4.056C6.3227 4.556 2.6667 8.524 2.6667 13.3333c0 5.1467 4.1867 9.3333 9.3333 9.3333s9.3333-4.1867 9.3333-9.3333c0-4.808-3.656-8.7773-8.3333-9.2773z";
const NUT = "M9 1.6667H15", TRU = "M12 1.6667V5", CANH = "M19 3.6667L21.6667 6.3333", CANHT = "M21.6667 7.3333a1 1 0 0 1-.7067-.2933l-2.6667-2.6667a1 1 0 1 1 1.4133-1.4133l2.6667 2.6667a1 1 0 0 1-.7067 1.7067";
const TRUD = "M11 2h2v2.0553c-.3288-.0352-.662-.0553-1-.0553s-.6712.0201-1 .0553z", TRUT = "M11 2h2V4.8h-2z";
const DUR = 880, T = 330, B = 520;
// Nút trượt dọc cuống, cuống ngắn lại đúng bấy nhiêu nên không đâm vào lòng mặt đồng hồ.
const NHAN = [[140, "O", 0.5333], [215, "L", 0.5333], [T, "F", 0], [T + 80, "O", -1], [T + 215, "G", 0.2], [T + 330, "G", 0]];
const nut = (f) => NHAN.map(([t, e, v]) => `${t}${e} ${f(v).toFixed(4)}`).join(", ");
export default {
  y: "Nút bấm lún xuống nạp, tia sét co lên ngả ra sau, rồi nút nhả và tia sét đánh thẳng xuống một nhát mạnh, giật thêm một nhát nhẹ, cả đồng hồ dội xuống xoay lắc, hai nút nảy ra theo quán tính",
  spec: spec(DUR, {
    than: { o: "12 13.3333", ty: `140O .2, 215L .2, ${T}L 0, ${T + 85}O 1.1333, ${B}G .1333, ${B + 80}O .4667, 760G 0`, r: `${T}L 0, ${T + 85}O -8, ${B}G 1, ${B + 80}O -2.5, 790G 0` },
    set: { o: "12 13.3333", up: "than", ty: `140O -1.5333, 215L -1.5333, ${T}F .5333, ${T + 90}O -.4667, ${B}F .4, 720G 0`, r: `140O 11, 215L 11, ${T}F -2, ${T + 90}O 5, ${B}F 0`, s: `140O .82, 215L .82, ${T}F 1.08, ${T + 90}O .95, ${B}F 1.05, 720G 1` },
    nut: { o: "12 1.6667", up: "than", ty: nut((v) => v) },
    tru: { o: "12 6", up: "than", sy: nut((v) => (5.3333 - v) / 5.3333) },
    trud: { o: "12 4", up: "than", sy: nut((v) => (2 - v) / 2) },
    canh: { o: "20.3333 5", up: "than", tx: `${T + 10}L 0, ${T + 95}O .6667, ${T + 230}G -.1333, ${T + 350}G 0`, ty: `${T + 10}L 0, ${T + 95}O -.6667, ${T + 230}G .1333, ${T + 350}G 0` },
  }, { tron: true }),
  ve: {
    outline: net("nut", NUT) + net("tru", TRU) + net("than", MAT) + net("canh", CANH) + mang("set", SET, 2) + net("set", SET, 2),
    "outline-duo": mang("than", MAT, 2, 'opacity=".3"') + net("nut", NUT) + net("tru", TRU) + net("than", MAT) + net("canh", CANH) + mang("set", SET) + net("set", SET),
    fill: mang("canh", CANHT, 2) + net("nut", NUT) + mang("trud", TRUT) + khoet(den("set", SETT), mang("than", MATF)),
    "fill-duo": mang("than", MATT, 2, 'opacity=".4"') + mang("canh", CANHT) + mang("set", SETT) + net("nut", NUT) + mang("trud", TRUD),
  },
};
