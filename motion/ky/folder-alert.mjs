import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { thuMuc, ghep } from "./folder-bolt.mjs";
const NEN = "M10.376 8.7002L10.5059 8.53418C11.1542 7.75408 12.0851 7.36588 13.0143 7.36963L13.75 6.75H4.25C3.145 6.75 2.25 7.645 2.25 8.75V13.25C2.25 14.355 3.145 15.25 4.25 15.25H6.8125C6.81114 14.6663 6.96899 14.0668 7.32129 13.5107L10.2539 8.87988L10.376 8.7002Z";
const TAM = "M15.5 16.25H15.933C16.721 16.25 17.2 15.381 16.778 14.715L13.845 10.084C13.452 9.46402 12.548 9.46402 12.155 10.084L9.222 14.715C8.8 15.381 9.279 16.25 10.067 16.25H10.5", THAN = "M13 12.75V14.75", CHAM = "M13 17.5a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M17.4116 14.3137L14.4785 9.6828C14.1557 9.1735 13.603 8.8688 13 8.8688C12.397 8.8688 11.8442 9.1735 11.5215 9.6828L8.58841 14.3137C8.24711 14.8528 8.22611 15.5349 8.53371 16.094C8.84131 16.6531 9.42871 17.0002 10.0669 17.0002H15.9331C16.5713 17.0002 17.1587 16.653 17.4663 16.094C17.7739 15.535 17.7529 14.8528 17.4116 14.3137Z", THANT = "M13 11.2502V13.0002", CHAMT = "M13 16.0002a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const DUR = 900, T = 320, HO = den("dau", TAMT, 'stroke="#000" stroke-width="3" stroke-linejoin="round"') + den("truoc", TAMT, 'stroke="#000" stroke-width="2.7" stroke-linejoin="round"');
// Cùng nhịp với biển ở file-alert: tam giác đứng trên cạnh đáy nên lắc là đổi chân (CHAN là nửa bề rộng chân).
const CHAN = 3.7, NGHIENG = track("r", `150O -5, 215L -5, ${T}F 0, 440G 9.5, 585S -5.2, 715S 2.2, 830S 0`, DUR), NHAC = track("ty", `150O -.1, 215L -.1, ${T}F 0`, DUR), LUI = track("tx", `${T}L 0, 440G -1.1, 585G 0`, DUR);
const lac = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c), dac = (c) => khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t");
export default {
  y: "Biển tam giác nghiêng lên, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, thư mục giật mình ngửa ra và bật hé nắp",
  spec: spec(DUR, {
    dau: khung(DUR, "13 17", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: tai(NHAC, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }),
    than2: { o: "13 17.1", up: "dau", ty: `150O -1.1, 215L -1.1, ${T}F 0`, s: `150O .84, 215L .84, ${T}F 1.07, 400L 1.07, 560G 1` },
    than: { o: "2.25 16", r: `${T}L 0, 410O -4, 590G .5, 760G 0` },
    lung: { o: "9 9", up: "than", sy: `${T}L 1, 425O 1.13, 600G .98, 760G 1` },
    truoc: { o: "9 16", up: "than", sy: `${T}L 1, 425O .95, 600G 1.01, 760G 1` },
  }, { tron: true }),
  ve: ghep(thuMuc({ y: 8.414, x: 6.0666, nen: NEN, ho: HO }), (c, dacRuot) => (dacRuot ? dac(c) : lac(c))),
};
