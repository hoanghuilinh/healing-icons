import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { thuMuc, ghep } from "./folder-bolt.mjs";
const NEN = "M13.8347 11.6003L14.0079 11.3789C14.8723 10.3388 16.1135 9.8212 17.3524 9.8262L18.3333 9H5.6667C4.1933 9 3 10.1933 3 11.6667V17.6667C3 19.14 4.1933 20.3333 5.6667 20.3333H9.0833C9.0815 19.5551 9.292 18.7557 9.7617 18.0143L13.6719 11.8398L13.8347 11.6003Z";
const TAM = "M20.6667 21.6667H21.244C22.2947 21.6667 22.9333 20.508 22.3707 19.62L18.46 13.4453C17.936 12.6187 16.7307 12.6187 16.2067 13.4453L12.296 19.62C11.7333 20.508 12.372 21.6667 13.4227 21.6667H14", THAN = "M17.3333 17V19.6667", CHAM = "M17.3333 23.3333a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M23.2155 19.0849L19.3047 12.9104C18.8743 12.2313 18.1373 11.8251 17.3333 11.8251C16.5293 11.8251 15.7923 12.2313 15.362 12.9104L11.4512 19.0849C10.9961 19.8037 10.9681 20.7132 11.3783 21.4587C11.7884 22.2041 12.5716 22.6669 13.4225 22.6669H21.2441C22.0951 22.6669 22.8783 22.204 23.2884 21.4587C23.6985 20.7133 23.6705 19.8037 23.2155 19.0849Z", THANT = "M17.3333 15.0003V17.3336", CHAMT = "M17.3333 21.3336a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const DUR = 900, T = 320, HO = den("dau", TAMT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"') + den("truoc", TAMT, 'stroke="#000" stroke-width="3.6" stroke-linejoin="round"');
// Cùng nhịp với biển ở file-alert: tam giác đứng trên cạnh đáy nên lắc là đổi chân (CHAN là nửa bề rộng chân).
const CHAN = 4.9333, NGHIENG = track("r", `150O -5, 215L -5, ${T}F 0, 440G 9.5, 585S -5.2, 715S 2.2, 830S 0`, DUR), NHAC = track("ty", `150O -.1333, 215L -.1333, ${T}F 0`, DUR), LUI = track("tx", `${T}L 0, 440G -1.4667, 585G 0`, DUR);
const lac = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c), dac = (c) => khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t");
export default {
  y: "Biển tam giác nghiêng lên, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, thư mục giật mình ngửa ra và bật hé nắp",
  spec: spec(DUR, {
    dau: khung(DUR, "17.3333 22.6667", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: tai(NHAC, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }),
    than2: { o: "17.3333 22.8", up: "dau", ty: `150O -1.4667, 215L -1.4667, ${T}F 0`, s: `150O .84, 215L .84, ${T}F 1.07, 400L 1.07, 560G 1` },
    than: { o: "3 21.3333", r: `${T}L 0, 410O -4, 590G .5, 760G 0` },
    lung: { o: "12 12", up: "than", sy: `${T}L 1, 425O 1.13, 600G .98, 760G 1` },
    truoc: { o: "12 21.3333", up: "than", sy: `${T}L 1, 425O .95, 600G 1.01, 760G 1` },
  }, { tron: true }),
  ve: ghep(thuMuc({ y: 11.2187, x: 8.0888, nen: NEN, ho: HO }), (c, dacRuot) => (dacRuot ? dac(c) : lac(c))),
};
