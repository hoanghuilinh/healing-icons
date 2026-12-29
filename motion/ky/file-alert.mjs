import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { gap, khung, tai, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 7.6523V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H6.3489", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H9.3824", L2T = "M5.75 9.75H8.75", L2D = "M5.75 9.75H9";
const TAM = "M15.75 16.75H16.183C16.9711 16.75 17.4495 15.8808 17.0278 15.2149L14.0948 10.5839C13.7022 9.964 12.7978 9.964 12.4052 10.5839L9.47217 15.2149C9.05047 15.8807 9.52888 16.75 10.317 16.75H10.75", THAN = "M13.25 13.25V15.25", CHAM = "M13.25 18a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M17.6616 14.8137L14.7285 10.1828C14.4057 9.67347 13.853 9.36877 13.25 9.36877C12.647 9.36877 12.0942 9.67347 11.7715 10.1828L8.83841 14.8137C8.49711 15.3528 8.47611 16.0349 8.78371 16.594C9.09131 17.1531 9.67871 17.5002 10.3169 17.5002H16.1831C16.8213 17.5002 17.4087 17.153 17.7163 16.594C18.0239 16.035 18.0029 15.3528 17.6616 14.8137Z", THANT = "M13.25 11.7502V13.5002", CHAMT = "M13.25 16.5002a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const DUR = 900;
// Khoảng hở 1,5 quanh tam giác đi theo dấu.
const HO = den("dau", TAMT, 'stroke="#000" stroke-width="3" stroke-linejoin="round"');
// Tam giác đứng trên cạnh đáy nên lắc là đổi chân: góc bên này chống xuống thì góc bên kia nhấc lên (CHAN là nửa bề rộng chân).
// Dấu sát mép phải và đáy khung: lúc động giữ lùi vào 0,12, chỉ về đúng chỗ ở 2 ms cuối.
const CHAN = 3.7, NGHIENG = track("r", "150O -5, 215L -5, 320F 0, 430O 11.5, 580S -5.2, 710S 2.2, 830S 0", DUR), NHAC = track("ty", "150O -.1, 215L -.1, 320F 0", DUR), LUI = track("tx", "150G -.12, 320G -.25, 430O -.5, 580G -.2, 830G -.12, 897L -.12, 899L 0", DUR), DAY = track("ty", "150G -.12, 897L -.12, 899L 0", DUR);
const lac = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c), dac = (c) => khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t");
export default {
  y: "Biển tam giác nhấc nghiêng lên, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, trang giấy giật ngả và góc giấy hé lên",
  spec: spec(DUR, {
    than: { o: "9 17", r: "318L 0, 415O -4.5, 590G .5, 760G 0" },
    ...gap(DUR, "323L 1, 430O .45, 600G 1.08, 760G 1"),
    dau: khung(DUR, "13.25 17.5", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: tai(NHAC, t) + tai(DAY, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }, [897, 899]),
    // Dòng chữ dưới rụt lại một chút mỗi khi biển ngả về phía nó.
    chu2: { o: "5.75 9.75", up: "than", d: "150O .13, 215L .13, 320F 0, 470L 0, 580G .13, 710G 0" },
    than2: { o: "13.25 17.6", up: "dau", ty: "150O -1.1, 215L -1.1, 320F 0", s: "150O .84, 215L .84, 320F 1.07, 400L 1.07, 560G 1" },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("chu2", L2) + lac(2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("chu2", L2) + lac(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("chu2", L2T)) + dac(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("chu2", L2D) + dac(1),
  },
};
