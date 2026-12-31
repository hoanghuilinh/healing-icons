import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
const DAI = "M19 21.6667L12 17L5 21.6667V5C5 3.5267 6.1933 2.3333 7.6667 2.3333H16.3333C17.8067 2.3333 19 3.5267 19 5V21.6667Z";
const KHOI = "M19 22.6667C18.806 22.6667 18.6127 22.61 18.4453 22.4987L12 18.2017L5.5547 22.4987C5.248 22.7031 4.8528 22.7233 4.528 22.5481C4.2031 22.3743 4 22.0351 4 21.6667V5C4 2.9779 5.6445 1.3333 7.6667 1.3333H16.3333C18.3555 1.3333 20 2.9779 20 5V21.6667C20 22.0352 19.7969 22.3744 19.472 22.5481C19.3243 22.6276 19.1621 22.6667 19 22.6667Z";
// Lúc chạy: phần đầu ghim yên, phần đuôi trượt dọc thân, nối nhau ở đoạn cạnh thẳng nên góc bo và độ dày nét không đổi.
const DAU = "M5 11.8667V5C5 3.5267 6.1933 2.3333 7.6667 2.3333H16.3333C17.8067 2.3333 19 3.5267 19 5V11.8667", CT = "M5 21.6667V7.3333", CP = "M19 21.6667V7.3333", VE = "M5 21.6667L12 17L19 21.6667";
const DAUK = "M4 12.1333V5C4 2.9779 5.6445 1.3333 7.6667 1.3333H16.3333C18.3555 1.3333 20 2.9779 20 5V12.1333z", DUOIK = "M4 6H20V21.6667C20 22.0352 19.7969 22.3744 19.472 22.5481C19.3243 22.6276 19.1621 22.6667 19 22.6667H5C4.8379 22.6667 4.6757 22.6276 4.528 22.5481C4.2031 22.3744 4 22.0352 4 21.6667z";
const VEK = "M12 18.2017L18.4453 22.4987C18.6127 22.61 18.806 22.6667 19 22.6667V26.6667H5V22.6667C5.194 22.6667 5.3873 22.61 5.5547 22.4987z", VET = "M12 17L19 21.6667V26.6667H5V21.6667z";
// Phần đuôi chỉ hiện từ chỗ phần đầu dừng lại: chồng dài thì mép nét bị đậm ở cỡ 16. Nét rút bớt bằng d, mảng tô che bằng mặt nạ đứng yên.
const CHE = den("ghim", "M-12-12H36V10.5333H-12z"), KEO = [[170, "O", -3.2], [210, "L", -3.2], [390, "O", 1], [450, "L", 1], [620, "G", -1.2], [780, "G", 0]], keo = (f) => KEO.map(([t, e, v]) => `${t}${e} ${+f(v).toFixed(4)}`).join(", ");
const ve = { up: "duoi", sy: "170O .84, 230L .84, 430O 1.16, 640G .9, 800G 1", k: "210G 0, 390G 13, 600G -12, 800G 0" }, hien = { op: "0L 0, 1L 1, 805L 1, 806L 0" };
const CUT = AN + ' style="stroke-linecap:butt"'; // hai đầu nối cắt phẳng, chỉ chồng 0,5
const net3 = net("lien", DAI) + net("dau", DAU, 1, CUT) + net("canh", CT, 1, CUT) + net("canh", CP, 1, CUT) + net("ve", VE, 1, AN);
const khoi = (op) => { const k = mang("dau", DAUK, op ? 2 : 1, AN) + khoet(CHE + den("vek", VEK), mang("khoi", DUOIK, op ? 2 : 1, AN)); return op ? mo(op, mang("lien", KHOI, 2), k) : k; };
export default {
  y: "Dải đánh dấu co lên lấy đà, bị kéo tuột xuống dài ra và lệch sang bên, rồi thả cho rút về, đuôi chữ V đung đưa trễ, mép trên ghim yên",
  spec: spec(840, {
    root: { o: "12 1.3333", k: "200G 0, 400O -7, 620G 4, 800G 0" },
    lien: { o: "12 12", op: "0L 1, 1L 0, 805L 0, 806L 1" },
    dau: { o: "12 1.3333", ...hien },
    duoi: { o: "12 1.3333", ty: keo((v) => v) },
    canh: { o: "12 1.3333", up: "duoi", d: "0L .2698, " + keo((v) => (3.8667 - v) / 14.3333), ...hien },
    khoi: { o: "12 1.3333", up: "duoi", ...hien },
    ve: { o: "12 21.6667", ...ve, ...hien },
    vek: { o: "12 22.6667", ...ve },
    vet: { o: "12 21.6667", ...ve },
  }, { tron: true }),
  ve: {
    outline: net3,
    "outline-duo": mo(0.3, mang("lien", DAI, 2), mang("dau", "M5 12.1333V5C5 3.5267 6.1933 2.3333 7.6667 2.3333H16.3333C17.8067 2.3333 19 3.5267 19 5V12.1333z", 2, AN) + khoet(CHE + den("vet", VET), mang("khoi", "M5 6H19V21.6667H5z", 2, AN))) + net3,
    fill: mang("lien", KHOI) + khoi(),
    "fill-duo": khoi(0.4),
  },
};
