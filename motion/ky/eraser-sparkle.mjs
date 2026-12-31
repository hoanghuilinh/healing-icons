import { spec, net, mang, khoet, den } from "./_dung.mjs";
const DAT = "M10.6667 20.3333H21.6667", MAY = "M6.7773 9.824L13.8893 16.936", VO = "M9.7109 6.8916L2.9653 13.636C2.184 14.416 2.184 15.6825 2.9653 16.4637L6.8347 20.3332H10.492L16.6365 14.1873";
const DUOI = "M6.7781 9.8239L2.9653 13.636C2.184 14.416 2.184 15.6825 2.9653 16.4637L6.8347 20.3332H10.492L13.8893 16.9351Z";
const DUOID = "M14.596 17.6425L6.0705 9.1172L2.2591 12.9284C1.692 13.4948 1.3795 14.248 1.3795 15.0495S1.6913 16.6048 2.2584 17.1712L6.1276 21.0404C6.3151 21.2279 6.5684 21.3333 6.8333 21.3333H10.4921C10.76 21.3333 11.0133 21.2267 11.2 21.04Z";
// Phần trên của cục tẩy ở Fill Duo vẽ đủ góc, chỗ khuyết do đốm sáng cắn vào và đi theo đốm.
const TREN = "M14.596 17.6425L6.0705 9.1172L9.8821 5.306C11.0533 4.1347 12.9533 4.1347 14.124 5.3067L18.408 9.5893C19.58 10.7613 19.58 12.66 18.408 13.832Z";
const DOM = "M21.9831 5.3841L19.4571 4.5429L18.6153 2.0169C18.4792 1.6093 18.0971 1.3333 17.6668 1.3333S16.8543 1.6093 16.7183 2.0169L15.8765 4.5429L13.3505 5.3841C12.9423 5.5208 12.6669 5.9024 12.6669 6.3333S12.9423 7.1459 13.3505 7.2825L15.8765 8.1237L16.7183 10.6497C16.8544 11.0573 17.2365 11.3333 17.6668 11.3333S18.4793 11.0573 18.6153 10.6497L19.4571 8.1237L21.9831 7.2825C22.3913 7.1459 22.6667 6.7643 22.6667 6.3333S22.3913 5.5208 21.9831 5.3841Z";
const DUR = 900;
// Tẩy bằng cao su: đáy bám mặt giấy, thân xiên theo chiều tay đẩy, nên đáy luôn nằm phẳng trên giấy.
const LUN = "185L 0, 240F .5333, 495L .5333, 650G -.08, 790G 0";
export default {
  y: "Cục tẩy ngả ra sau lấy đà, ấn xuống chà một đường dài tới trước trên mặt giấy rồi chà ngược về, mặt giấy lún theo, chỗ vừa tẩy sạch thì đốm sáng bùng lên xoay một phần tư vòng",
  spec: spec(DUR, {
    tay: { o: "10.492 20.3333", k: "145O 9, 185L 9, 260S -8, 335S 0, 430S 9, 500S 6, 650G -2, 790G 0", tx: "145O -.3333, 185L -.3333, 345G 3.8667, 360L 3.8667, 500G -.4, 525L -.4, 670G .16, 800G 0", ty: LUN },
    dat: { o: "16 20.3333", ty: LUN },
    dom: { o: "17.6667 6.3333", deu: 90, s: "160O .5, 405L .5, 545O 1.09, 570L 1.09, 690G .95, 800G 1", r: "160O -20, 405L -20, 580S 96, 710G 90", tx: "160O 3.6667, 405L 3.6667, 545O .4, 570L .4, 700G 0", ty: "160O -3.6667, 405L -3.6667, 545O 0" },
  }, { tron: true }),
  ve: {
    outline: net("dat", DAT) + net("tay", MAY) + net("tay", VO) + mang("dom", DOM, 2),
    "outline-duo": mang("tay", DUOI, 2, 'opacity=".3"') + net("dat", DAT) + net("tay", MAY) + net("tay", VO) + mang("dom", DOM),
    fill: net("dat", DAT) + mang("tay", DUOI) + net("tay", VO) + mang("dom", DOM, 2),
    "fill-duo": khoet(den("dom", DOM, 'stroke="#000" stroke-width="4" stroke-linejoin="round"'), mang("tay", TREN, 2, 'opacity=".4"')) + net("dat", DAT) + mang("tay", DUOID) + mang("dom", DOM),
  },
};
