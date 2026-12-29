import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { vanhHo, CAN, CAND, MAT } from "./magnifier-check.mjs";
const TAM = "M14.75 8.25H15.183C15.9711 8.25 16.4495 7.3808 16.0278 6.7149L13.0948 2.0839C12.7022 1.464 11.7978 1.464 11.4052 2.0839L8.47223 6.7149C8.05053 7.3807 8.52894 8.25 9.31704 8.25H9.75003", THAN = "M12.25 4.75V6.75", CHAM = "M12.25 9.5a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M16.6616 6.3137L13.7285 1.6828C13.4057 1.1735 12.853 .8688 12.25 .8688C11.647 .8688 11.0942 1.1735 10.7715 1.6828L7.8384 6.3137C7.4971 6.8528 7.4761 7.5349 7.7837 8.094C8.0913 8.6531 8.6787 9.0002 9.3169 9.0002H15.1831C15.8213 9.0002 16.4087 8.653 16.7163 8.094C17.0239 7.535 17.0029 6.8528 16.6616 6.3137Z", THANT = "M12.25 3.25V5", CHAMT = "M12.25 8a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
// Nền của outline-duo: mảng gốc đã khuyết sẵn, đi cứng theo kính nên hai đầu vành không sót mẩu nền; khoảng hở quanh biển chỉ ăn thêm khi biển ngả vào.
const NEND = "M8.39746 2.62598L6.57129 5.51074C5.20095 7.67465 6.75612 10.5 9.31738 10.5H9.75C9.77529 10.5 9.80092 10.4993 9.82617 10.498L9.90332 10.4941C9.92875 10.4928 9.95416 10.4909 9.97949 10.4883C10.2108 10.4647 10.4306 10.4035 10.6357 10.3154C10.9404 10.6295 11.3354 10.8538 11.7791 10.9478C11.8208 10.9567 11.8631 10.9644 11.9057 10.9709C12.0236 10.9889 12.0894 11.1268 12.0141 11.2194C11.0062 12.4579 9.47146 13.25 7.75 13.25C4.7125 13.25 2.25 10.7875 2.25 7.75C2.25 4.7125 4.7125 2.25 7.75 2.25C7.95853 2.37771 8.17581 2.50179 8.39746 2.62598Z";
const GOC = "M7.75 1.5a6.25 6.25 0 1 0 3.857 11.168l3.613 3.612a.75.75 0 1 0 1.06-1.06l-4.111-4.112a.75.75 0 0 0-1.06 0A4.8 4.8 0 0 1 7.75 12.5a4.75 4.75 0 0 1 0-9.5.75.75 0 0 0 0-1.5";
const DUR = 880, CHAN = 3.7;
// Khoảng hở 1,5 quanh biển đi theo biển.
const HO = den("dau", TAMT, 'stroke="#000" stroke-width="3" stroke-linejoin="round"'), HON = den("dau", TAMT, 'stroke="#000" stroke-width="2.7" stroke-linejoin="round"');
// Tam giác đứng trên cạnh đáy, lắc là đổi chân: góc bên này chống xuống thì góc bên kia nhấc lên.
const NGHIENG = track("r", "150O -5, 215L -5, 320F 0, 430O 12, 455L 12, 590S -4.5, 710S 1.5, 810S 0", DUR), NGANG = track("tx", "320L 0, 430O .3, 455L .3, 600G 0", DUR);
const lac = (c) => net("dau", TAM, c) + net("than", THAN, c) + mang("than", CHAM, c), dac = (c) => khoet(netDen("than", THANT) + den("than", CHAMT), mang("dau", TAMT, c), "t");
// Đầu vành phía biển giật lùi lại lúc dấu than gõ, vành há rộng ra, rồi khép về. Đầu kia gắn cứng vào cán.
const MO = "326L 0, 440O 13, 470L 13, 640G -3, 780G 0", V = vanhHo(DUR, "vanh", 45, 270, "0L 0", MO), LUI = track("r", MO, DUR);
// Outline Duo: nền lùi theo đầu vành, không thò ra ngoài khi vành há.
const CAT = den("cat", "M7.75 7.75L8.863 -.172L18 -2V7.75Z");
export default {
  y: "Dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, kính lúp bị giật văng ra quanh tay cầm, miệng vành há rộng rồi khép về",
  spec: spec(DUR, {
    kinh: { o: "15.75 15.75", r: "326L 0, 445O -7.5, 470L -7.5, 650G 1.2, 790G 0" },
    ...V.bp,
    cat: khung(DUR, "7.75 7.75", "kinh", (t) => ({ r: -tai(LUI, t) })),
    dau: khung(DUR, "12.25 9", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(NGANG, t), ty: -CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }),
    than: { o: "12.25 9.1", up: "dau", ty: "150O -.65, 215L -.65, 320F .12, 400L .12, 560G 0", s: "150O .93, 215L .93, 320F 1" },
  }, { tron: true }),
  ve: {
    outline: net("kinh", CAN) + V.ve(1) + lac(2),
    "outline-duo": khoet(HON + CAT, mang("kinh", NEND, 2, 'opacity=".3"'), "n") + net("kinh", CAN) + V.ve(1) + lac(1),
    fill: V.ve(1, GOC) + V.can(1) + dac(2),
    "fill-duo": khoet(HO, mang("kinh", MAT, 2, 'opacity=".4"'), "d") + mang("kinh", CAND) + dac(1),
  },
};
