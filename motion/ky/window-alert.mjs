import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
const TAM = "M15.75 16.75H16.183C16.971 16.75 17.45 15.88 17.028 15.21L14.095 10.58C13.702 9.95999 12.798 9.95999 12.405 10.58L9.47201 15.21C9.05101 15.88 9.52901 16.75 10.317 16.75H10.75", THAN = "M13.25 13.25V15.25", CHAM = "M13.25 18a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M17.6621 14.8101L14.7291 10.1801C14.4061 9.67005 13.8531 9.37 13.2501 9.37C12.6471 9.37 12.0941 9.66995 11.7721 10.1801L8.83808 14.8101C8.49708 15.35 8.47608 16.0301 8.78408 16.59C9.09108 17.1501 9.67909 17.5 10.3171 17.5H16.1831C16.8211 17.5 17.4091 17.15 17.7161 16.59C18.0241 16.0301 18.0031 15.35 17.6621 14.8101Z";
const TAMD = "M17.6617 15.3135L14.7286 10.6826C14.4058 10.1733 13.8531 9.86865 13.2501 9.86865C12.6471 9.86865 12.0943 10.1733 11.7716 10.6826L8.8385 15.3135C8.4972 15.8526 8.4762 16.5347 8.7838 17.0938C9.0914 17.6528 9.6788 18 10.317 18H16.1832C16.8214 18 17.4088 17.6528 17.7164 17.0938C18.024 16.5347 18.003 15.8526 17.6617 15.3135Z";
const lo = (y) => netDen("than2", `M13.25 ${11.75 + y}V${13.5 + y}`) + den("than2", `M13.25 ${16.5 + y}a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z`);
const DUR = 900, T = 320;
// Cùng nhịp với biển ở file-alert: tam giác lắc là đổi chân (CHAN là nửa bề rộng chân). Đỉnh biển cách vạch tiêu đề có 0,87 nên ba kiểu đầu cho chân lún 0,3 thay vì nhấc cả biển; Fill Duo ("daud") đáy đã chạm 18 mà đỉnh còn rộng thì nhấc đủ.
const CHAN = 3.7, NGHIENG = track("r", `150O -5, 215L -5, ${T}F 0, 430O 11, 580S -5, 710S 2, 830S 0`, DUR), LUI = track("tx", `150G -.12, ${T}G -.25, 430O -.5, 580G -.2, 800G -.12, 897G -.1, 899L 0`, DUR), DAY = track("ty", "150G -.12, 800G -.12, 897G -.1, 899L 0", DUR);
const bien = (lun) => khung(DUR, "13.25 17.5", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: tai(DAY, t) + Math.min(0, lun - CHAN * Math.abs(Math.sin((r * Math.PI) / 180))) }; }, [897, 899]);
const go = (up) => ({ o: "13.25 17.6", up, ty: `150O -1.1, 215L -1.1, ${T}F 0`, s: `150O .84, 215L .84, ${T}F 1.07, 400L 1.07, 560G 1` });
export default {
  y: "Biển tam giác nghiêng lên, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, cửa sổ giật bắn sang trái rồi lắc về như báo lỗi, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    dau: bien(0.3), daud: bien(0), than2: go("dau"), than3: go("daud"),
    khung: { o: "1 2", tx: `${T}L 0, 410O -.85, 435L -.85, 575S .5, 730G 0`, r: `${T}L 0, 415O -2, 440L -2, 590S .5, 740G 0` },
    ...chamNhay(T + 5, T + 85),
  }, { tron: true }),
  // Lòng cửa sổ Fill Duo vẽ đủ, luồn dưới thanh tiêu đề 0,8 để lúc nghiêng không hở sọc; khoảng hở khoét đúng 1,5 quanh dấu và đi theo dấu.
  ve: cuaSo({
    vien: "M16.25 7.75V4.75C16.25 3.65 15.355 2.75 14.25 2.75H3.75C2.645 2.75 1.75 3.65 1.75 4.75V13.25C1.75 14.35 2.645 15.25 3.75 15.25H6.3479",
    to: "M6.3559 14.5H3.75C3.0596 14.5 2.5 13.9404 2.5 13.25V8H16.251C16.6652 8 17.001 7.6642 17.001 7.25V4.75C17.001 3.2312 15.7698 2 14.251 2H3.75C2.2312 2 1 3.2312 1 4.75V13.25C1 14.7688 2.2312 16 3.75 16H6.3559C6.7699 16 7.1059 15.6602 7.1059 15.25C7.1059 14.8398 6.7699 14.5 6.3559 14.5Z",
    long: "M1.00012 6.2H17.0001V12.5C17.0001 14.5 15.5 16 13.5 16H3.75012C2.23352 16 1.00012 14.7667 1.00012 13.2501Z",
    ho: den("daud", TAMD, 'stroke="#000" stroke-width="3" stroke-linejoin="round"'),
  }, (c, s) => s === "fill" ? khoet(lo(0), mang("dau", TAMT, c), "b") : s === "fill-duo" ? khoet(lo(0.5).replaceAll("than2", "than3"), mang("daud", TAMD, c), "b") : net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c)),
};
