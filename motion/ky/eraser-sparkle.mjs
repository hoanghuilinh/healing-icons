import { spec, net, mang, khoet, den } from "./_dung.mjs";
const DAT = "M8 15.25H16.25", MAY = "M5.083 7.368L10.417 12.702", VO = "M7.2832 5.1687L2.224 10.227C1.638 10.812 1.638 11.7619 2.224 12.3478L5.126 15.2499H7.869L12.4774 10.6405";
const DUOI = "M5.0836 7.3679L2.224 10.227C1.638 10.812 1.638 11.7619 2.224 12.3478L5.126 15.2499H7.869L10.417 12.7013Z";
const DUOID = "M10.947 13.2319L4.5529 6.8379L1.6943 9.6963C1.269 10.1211 1.0346 10.686 1.0346 11.2871S1.2685 12.4536 1.6938 12.8784L4.5957 15.7803C4.7363 15.9209 4.9263 16 5.125 16H7.8691C8.07 16 8.26 15.92 8.4 15.78Z";
// Phần trên của cục tẩy ở Fill Duo vẽ đủ góc, chỗ khuyết do đốm sáng cắn vào và đi theo đốm.
const TREN = "M10.947 13.2319L4.5529 6.8379L7.4116 3.9795C8.29 3.101 9.715 3.101 10.593 3.98L13.806 7.192C14.685 8.071 14.685 9.495 13.806 10.374Z";
const DOM = "M16.4873 4.0381L14.5928 3.4072L13.9615 1.5127C13.8594 1.207 13.5728 1 13.2501 1S12.6407 1.207 12.5387 1.5127L11.9074 3.4072L10.0129 4.0381C9.7067 4.1406 9.5002 4.4268 9.5002 4.75S9.7067 5.3594 10.0129 5.4619L11.9074 6.0928L12.5387 7.9873C12.6408 8.293 12.9274 8.5 13.2501 8.5S13.8595 8.293 13.9615 7.9873L14.5928 6.0928L16.4873 5.4619C16.7935 5.3594 17 5.0732 17 4.75S16.7935 4.1406 16.4873 4.0381Z";
const DUR = 900;
// Tẩy bằng cao su: đáy bám mặt giấy, thân xiên theo chiều tay đẩy, nên đáy luôn nằm phẳng trên giấy.
const LUN = "185L 0, 240F .4, 495L .4, 650G -.06, 790G 0";
export default {
  y: "Cục tẩy ngả ra sau lấy đà, ấn xuống chà một đường dài tới trước trên mặt giấy rồi chà ngược về, mặt giấy lún theo, chỗ vừa tẩy sạch thì đốm sáng bùng lên xoay một phần tư vòng",
  spec: spec(DUR, {
    tay: { o: "7.869 15.25", k: "145O 9, 185L 9, 260S -8, 335S 0, 430S 9, 500S 6, 650G -2, 790G 0", tx: "145O -.25, 185L -.25, 345G 2.9, 360L 2.9, 500G -.3, 525L -.3, 670G .12, 800G 0", ty: LUN },
    dat: { o: "12 15.25", ty: LUN },
    dom: { o: "13.25 4.75", deu: 90, s: "160O .5, 405L .5, 545O 1.09, 570L 1.09, 690G .95, 800G 1", r: "160O -20, 405L -20, 580S 96, 710G 90", tx: "160O 2.75, 405L 2.75, 545O .3, 570L .3, 700G 0", ty: "160O -2.75, 405L -2.75, 545O 0" },
  }, { tron: true }),
  ve: {
    outline: net("dat", DAT) + net("tay", MAY) + net("tay", VO) + mang("dom", DOM, 2),
    "outline-duo": mang("tay", DUOI, 2, 'opacity=".3"') + net("dat", DAT) + net("tay", MAY) + net("tay", VO) + mang("dom", DOM),
    fill: net("dat", DAT) + mang("tay", DUOI) + net("tay", VO) + mang("dom", DOM, 2),
    "fill-duo": khoet(den("dom", DOM, 'stroke="#000" stroke-width="3" stroke-linejoin="round"'), mang("tay", TREN, 2, 'opacity=".4"')) + net("dat", DAT) + mang("tay", DUOID) + mang("dom", DOM),
  },
};
