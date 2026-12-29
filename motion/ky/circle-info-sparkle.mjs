import { spec, net, mang, khoet, den } from "./_dung.mjs";
const VONG = "M8.9884 1.7917C8.7455 1.7661 8.4999 1.75 8.25 1.75C4.246 1.75 1 4.9961 1 9C1 13.0039 4.246 16.25 8.25 16.25C12.0918 16.25 15.2273 13.2593 15.4758 9.4805";
const NEN = "M14.25 9c-.97 0-1.827-.618-2.134-1.538l-.395-1.183-1.182-.394a2.248 2.248 0 0 1-.963-3.639c.098-.11.087-.223.057-.358-.532-.125-.813-.138-1.383-.138A7.25 7.25 0 1 0 15.5 9c0-.126-.002-.075-.008-.2-.094.011-.194-.062-.29-.016A2.2 2.2 0 0 1 14.25 9";
const DIA = "M16.106 7.513a2.247 2.247 0 0 1-3.99-.551l-.27-.808-.807-.27A2.25 2.25 0 0 1 9.5 3.75c0-.97.618-1.828 1.538-2.134l.15-.05A8 8 0 0 0 8.25 1c-4.411 0-8 3.589-8 8s3.589 8 8 8 8-3.589 8-8c0-.508-.053-1.004-.144-1.487";
const THAN = "M8.25 12.75V9.25C8.25 8.9739 8.0261 8.75 7.75 8.75H7", THANT = "M9 12.75a.75.75 0 0 1-1.5 0V9.5H7A.75.75 0 0 1 7 8h.75C8.44 8 9 8.56 9 9.25z", CHAM = "M8.25 6.75a1.001 1.001 0 0 1 0-2 1.001 1.001 0 0 1 0 2";
const DOM = "m17.487 3.038-1.894-.631-.631-1.894a.75.75 0 0 0-1.423 0l-.632 1.894-1.894.631a.752.752 0 0 0 0 1.424l1.894.631.632 1.894a.75.75 0 0 0 1.423 0l.631-1.894 1.894-.631a.75.75 0 0 0 0-1.424", DOMT = "m16.987 3.039-1.52-.507-.506-1.519a.75.75 0 0 0-1.422 0l-.507 1.519-1.52.507a.75.75 0 0 0 0 1.422l1.52.507.507 1.519a.75.75 0 0 0 1.422 0l.507-1.519 1.52-.507a.75.75 0 0 0 0-1.422";
const khe = (w) => `<path data-part="khe" fill="#000" stroke="#000" stroke-width="${w}" stroke-linejoin="round" d="${DOMT}"/>`;
// Đốm to nhất lúc đang chéo góc (bốn cánh chỉ vào khoảng trống). Đốm bản nét chạm mép trên và mép phải: giữ lùi vào 0,1 tới sát lúc hết.
const XOAY = "160O -18, 190G -18, 390S 93, 440G 96, 590G 88, 720G 90", DX = "160O -.1, 190G -.1, 265G -.2, 440L -.2, 590G -.1, 854L -.1, 859L 0", DY = "160O .1, 190G .1, 265G .2, 440L .2, 590G .1, 854L .1, 859L 0";
export default {
  y: "Đốm sáng thu nhỏ xoay ngược rồi bùng lên xoay một phần tư vòng, chữ i giật mình nhảy dựng lên, chấm nảy cao hơn thân, vòng tròn bị ánh loé đẩy lún rồi bật về hất chữ lên",
  spec: spec(860, {
    dom: { o: "14.25 3.75", deu: 90, s: "160O .5, 190G .5, 300S 1.15, 350G 1.02, 440G 1.02, 590G .95, 720G 1", r: XOAY, tx: DX, ty: DY },
    // Lỗ quanh đốm ở bản tô thu ít hơn đốm, để lúc đốm nhỏ khe vẫn đủ rộng.
    khe: { o: "14.25 3.75", deu: 90, s: "160O .72, 190G .72, 300S .98, 350G .98, 440G 1.02, 590G .95, 720G 1", r: XOAY, tx: DX, ty: DY },
    vong: { o: "8.25 9", ty: "238G 0, 350O .85, 365G .85, 490G -.1, 700G 0", r: "238G 0, 350O -7, 365G -7, 490G .8, 700G 0" },
    // Chữ i nằm trong vòng nên lún cùng vòng, rồi được hất lên lúc vòng bật về.
    chu: { o: "8.25 13.5", r: "238G 0, 350O -5, 365G -5, 500O -11, 530G -11, 660G 1.5, 780G 0", ty: "238G 0, 350O .8, 365G .8, 490O -.45, 520G -.45, 630F .15, 760G 0" },
    than: { o: "8.25 13.5", up: "chu", sy: "248G 1, 350O .88, 365G .88, 490O 1.06, 520G 1.06, 640G .93, 770G 1" },
    cham: { o: "8.25 5.75", up: "chu", ty: "248G 0, 350O .4, 370G .4, 515O -.62, 540G -.62, 650F .4, 780G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vong", VONG) + mang("cham", CHAM) + net("than", THAN) + mang("dom", DOM, 2),
    "outline-duo": khoet(khe(3), mang("vong", NEN, 2, 'opacity=".3"')) + net("vong", VONG) + mang("cham", CHAM) + net("than", THAN) + mang("dom", DOM),
    fill: khoet(khe(2.8) + den("than", THANT) + den("cham", CHAM), mang("vong", DIA)) + mang("dom", DOMT, 2),
    "fill-duo": khoet(khe(2.8), mang("vong", DIA, 2, 'opacity=".4"')) + mang("than", THANT) + mang("cham", CHAM) + mang("dom", DOMT),
  },
};
