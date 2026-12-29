import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
const DAI = "M14.25 16.25L9 12.75L3.75 16.25V3.75C3.75 2.645 4.645 1.75 5.75 1.75H12.25C13.355 1.75 14.25 2.645 14.25 3.75V16.25Z";
const KHOI = "M14.25 17C14.1045 17 13.9595 16.9575 13.834 16.874L9 13.6513L4.166 16.874C3.936 17.0273 3.6396 17.0425 3.396 16.9111C3.1523 16.7807 3 16.5263 3 16.25V3.75C3 2.2334 4.2334 1 5.75 1H12.25C13.7666 1 15 2.2334 15 3.75V16.25C15 16.5264 14.8477 16.7808 14.604 16.9111C14.4932 16.9707 14.3716 17 14.25 17Z";
// Lúc chạy: phần đầu ghim yên, phần đuôi trượt dọc thân, nối nhau ở đoạn cạnh thẳng nên góc bo và độ dày nét không đổi.
const DAU = "M3.75 8.9V3.75C3.75 2.645 4.645 1.75 5.75 1.75H12.25C13.355 1.75 14.25 2.645 14.25 3.75V8.9", CT = "M3.75 16.25V5.5", CP = "M14.25 16.25V5.5", VE = "M3.75 16.25L9 12.75L14.25 16.25";
const DAUK = "M3 9.1V3.75C3 2.2334 4.2334 1 5.75 1H12.25C13.7666 1 15 2.2334 15 3.75V9.1z", DUOIK = "M3 4.5H15V16.25C15 16.5264 14.8477 16.7808 14.604 16.9111C14.4932 16.9707 14.3716 17 14.25 17H3.75C3.6284 17 3.5068 16.9707 3.396 16.9111C3.1523 16.7808 3 16.5264 3 16.25z";
const VEK = "M9 13.6513L13.834 16.874C13.9595 16.9575 14.1045 17 14.25 17V20H3.75V17C3.8955 17 4.0405 16.9575 4.166 16.874z", VET = "M9 12.75L14.25 16.25V20H3.75V16.25z";
// Phần đuôi chỉ hiện từ chỗ phần đầu dừng lại: chồng dài thì mép nét bị đậm ở cỡ 16. Nét rút bớt bằng d, mảng tô che bằng mặt nạ đứng yên.
const CHE = den("ghim", "M-9-9H27V7.9H-9z"), KEO = [[170, "O", -2.4], [210, "L", -2.4], [390, "O", 0.75], [450, "L", 0.75], [620, "G", -0.9], [780, "G", 0]], keo = (f) => KEO.map(([t, e, v]) => `${t}${e} ${+f(v).toFixed(4)}`).join(", ");
const ve = { up: "duoi", sy: "170O .84, 230L .84, 430O 1.16, 640G .9, 800G 1", k: "210G 0, 390G 13, 600G -12, 800G 0" }, hien = { op: "0L 0, 1L 1, 805L 1, 806L 0" };
const CUT = AN + ' style="stroke-linecap:butt"'; // hai đầu nối cắt phẳng, chỉ chồng 0,5
const net3 = net("lien", DAI) + net("dau", DAU, 1, CUT) + net("canh", CT, 1, CUT) + net("canh", CP, 1, CUT) + net("ve", VE, 1, AN);
const khoi = (op) => { const k = mang("dau", DAUK, op ? 2 : 1, AN) + khoet(CHE + den("vek", VEK), mang("khoi", DUOIK, op ? 2 : 1, AN)); return op ? mo(op, k) : k; };
export default {
  y: "Dải đánh dấu co lên lấy đà, bị kéo tuột xuống dài ra và lệch sang bên, rồi thả cho rút về, đuôi chữ V đung đưa trễ, mép trên ghim yên",
  spec: spec(840, {
    root: { o: "9 1", k: "200G 0, 400O -7, 620G 4, 800G 0" },
    lien: { o: "9 9", op: "0L 1, 1L 0, 805L 0, 806L 1" },
    dau: { o: "9 1", ...hien },
    duoi: { o: "9 1", ty: keo((v) => v) },
    canh: { o: "9 1", up: "duoi", d: "0L .2698, " + keo((v) => (2.9 - v) / 10.75), ...hien },
    khoi: { o: "9 1", up: "duoi", ...hien },
    ve: { o: "9 16.25", ...ve, ...hien },
    vek: { o: "9 17", ...ve },
    vet: { o: "9 16.25", ...ve },
  }, { tron: true }),
  ve: {
    outline: net3,
    "outline-duo": mang("lien", DAI, 2, 'opacity=".3"') + mo(0.3, mang("dau", "M3.75 9.1V3.75C3.75 2.645 4.645 1.75 5.75 1.75H12.25C13.355 1.75 14.25 2.645 14.25 3.75V9.1z", 2, AN) + khoet(CHE + den("vet", VET), mang("khoi", "M3.75 4.5H14.25V16.25H3.75z", 2, AN))) + net3,
    fill: mang("lien", KHOI) + khoi(),
    "fill-duo": mang("lien", KHOI, 2, 'opacity=".4"') + khoi(0.4),
  },
};
