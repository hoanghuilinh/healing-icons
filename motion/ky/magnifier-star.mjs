import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { vanhHo, CAN, CAND, NEN, MAT } from "./magnifier-check.mjs";
const SAO = "M7.3333 11.7907L8.776 14.712L12 15.1813L9.6667 17.4547L10.2173 20.6667L7.3333 19.1507L4.4493 20.6667L5 17.4547L2.6667 15.1813L5.8907 14.712L7.3333 11.7907Z";
const SAOT = "M12.1427 14.192L9.44 13.7987L8.2307 11.348C7.892 10.6653 6.7747 10.6653 6.436 11.348L5.2267 13.7987L2.524 14.192A.9987 .9987 0 0 0 1.9693 15.8973L3.9267 17.804L3.464 20.4973A1 1 0 0 0 4.9147 21.552L7.3333 20.28L9.752 21.552A.9867 .9867 0 0 0 10.804 21.476A1 1 0 0 0 11.2027 20.4973L10.74 17.804L12.6973 15.8973A.9987 .9987 0 0 0 12.1427 14.192Z";
// Nền Outline Duo lúc nghỉ là mảng gốc; lúc động là mặt kính tròn có khoảng hở đi theo sao.
const NGHI = "M10.3333 3C14.3833 3 17.6667 6.2833 17.6667 10.3333C17.6667 13.6444 14.3932 15.634 14.6304 15.0947C14.768 14.7817 14.9337 14.5468 14.78 14.0547C14.4517 13.0048 13.6105 12.4636 12.6432 12.2513L10.7669 11.9701L9.9219 10.2747C9.4219 9.4208 8.5315 8.8681 7.5456 8.7982L7.3333 8.7904C6.3361 8.7905 5.4116 9.2855 4.8568 10.0964L3.7987 11.7254C3.6635 11.1686 3 10.9318 3 10.3333C3 6.2833 6.2833 3 10.3333 3Z";
const DUR = 900, VIENHO = 'stroke="#000" stroke-width="4" stroke-linejoin="round"', HO = den("sao", SAOT, VIENHO);
// Vành khép lại ôm lấy sao, sao rơi ra thì bung mở; đầu phía cán không bao giờ rời cán.
const MO1 = "50L 0, 160O 12, 218L 12, 355S -70, 395L -70, 520S 24, 550L 24, 710G -3, 820G 0", MO2 = "218L 0, 355S -67, 395L -67, 505S 0", V = vanhHo(DUR, "vanh", 174.12, 405, MO1, MO2);
const QUAY = "165L 0, 550S 73, 650O 73, 770G 72", KINH = { o: "15.52 15.52" };
// Outline Duo: nền chỉ có ở phía trong dây cung nối hai đầu vành, dây cung chạy theo hai đầu vành.
const [d1, d2] = [track("r", MO1, DUR), track("r", MO2, DUR)], DO = Math.PI / 180, day = (t) => { const a = 174.12 + tai(d1, t), b = 45 - tai(d2, t); return [(a + b) / 2, a > b ? 7.3333 * Math.cos(((a - b) / 2) * DO) : 10.6667]; }, [M0, K0] = day(0);
const theoDay = () => khung(DUR, "10.3333 10.3333", "kinh", (t) => { const [m, k] = day(t); return { r: m - M0, tx: (k - K0) * Math.cos(m * DO), ty: (k - K0) * Math.sin(m * DO) }; });
const nuaMat = (k) => { const [c, s] = [Math.cos(M0 * DO), Math.sin(M0 * DO)], p = (n, v) => `${(10.3333 + n * c - v * s).toFixed(3)} ${(10.3333 + n * s + v * c).toFixed(3)}`; return `M${p(k, -26.6667)}L${p(k, 26.6667)}L${p(40, 26.6667)}L${p(40, -26.6667)}Z`; }, CATN = nuaMat(K0 - 0.1333);
// Fill Duo: mặt kính luôn là hình tròn đủ, chỉ khuyết theo khoảng hở của sao. VAT che phần kính vụn dưới chân sao lúc sao còn thấp, gạt đi khi sao đã lọt hẳn vào kính; CATD là mép cắt cạnh cán của hình gốc.
const VAT = "M-18.6667 15.4667H12.5333V40H-18.6667Z", CATD = "M15.476 16.8907L14.812 16.2267L12.6667 16L8 18.6667L8 22.6667L15.476 21.3333Z";
// Fill: hình nghỉ là mảng kính gốc, lúc động đổi sang nét vành và nét cán.
const KINHT = "M10.3333 2C5.7311 2 2 5.7311 2 10.3333C2 10.6201 2.0145 10.904 2.043 11.1842C2.0989 11.7337 2.5896 12.1338 3.139 12.0779C3.6885 12.0221 4.0886 11.5314 4.0327 10.9819C4.0111 10.769 4 10.5527 4 10.3333C4 6.8356 6.8356 4 10.3333 4C13.8311 4 16.6667 6.8356 16.6667 10.3333C16.6667 12.0687 15.9699 13.6397 14.8385 14.7845C14.8292 14.7932 14.8201 14.802 14.8111 14.8111C14.5875 15.0347 14.4919 15.3379 14.5243 15.6295C14.5484 15.8475 14.644 16.0591 14.8111 16.2263L20.2929 21.7071C20.6835 22.0976 21.3165 22.0976 21.7071 21.7071C22.0976 21.3165 22.0976 20.6835 21.7071 20.2929L16.8905 15.4764C18.0025 14.0604 18.6667 12.2737 18.6667 10.3333C18.6667 5.7311 14.9356 2 10.3333 2Z";
const sao = (c) => net("sao", SAO, c);
export default {
  y: "Sao nhún xuống rồi nhảy vọt vào mặt kính, xoay đúng một cánh, vành kính khép lại ôm lấy sao, sao rơi về chỗ thì vành bung mở và kính nhún theo",
  spec: spec(DUR, {
    nhay: { o: "7.3333 21.6667", tx: "185L 0, 290O 3, 440L 3, 552F 0", ty: "185L 0, 350O -7.4667, 425L -7.4667, 550F 0", sx: "150O 1.07, 185L 1.07, 330O .86, 425L .86, 550F 1, 615O 1.06, 745G 1", sy: "150O .83, 185L .83, 330O .86, 425L .86, 550F 1, 615O .88, 745G 1.02, 840G 1" },
    sao: { o: "7.3333 16.6973", up: "nhay", deu: 72, r: QUAY },
    kinh: { ...KINH, s: "255L 1, 390O 1.05, 425L 1.05, 590G .97, 760G 1", tx: "255L 0, 390O .4667, 425L .4667, 590G -.2667, 760G 0", ty: "255L 0, 390O -.6, 425L -.6, 590G .4, 760G 0" },
    ...V.bp,
    cat: theoDay(),
    vat: { o: "7.3333 21.6667", up: "nhay", tx: "220L 0, 223L -21.3333, 508L -21.3333, 511L 0" },
    catd: { ...KINH, up: "kinh", ty: "185L 0, 225O 6.6667, 540L 6.6667, 610G 0", tx: "185L 0, 225O -2.6667, 540L -2.6667, 610G 0" },
    // Outline Duo: khoảng hở quanh sao thu vào dưới nét sao khi sao nằm trong kính, để nền kính không vỡ vụn.
    ho: { o: "7.3333 16.6973", up: "nhay", deu: 72, r: QUAY, s: "182L 1, 202L .6, 541L .6, 561L 1" },
    nen0: { ...KINH, up: "kinh", op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` }, nen: { ...KINH, up: "kinh", op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
  }, { tron: true }),
  ve: {
    outline: net("kinh", CAN) + V.ve(1) + sao(2),
    "outline-duo": `<g data-lop="" opacity=".3">${mang("nen0", NGHI, 2)}${khoet(den("ho", SAOT, VIENHO) + den("cat", CATN), mang("nen", NEN, 2, AN), "n")}</g>` + mang("sao", SAO, 2, 'opacity=".3"') + net("kinh", CAN) + V.ve(1) + sao(1),
    fill: mang("vanh0", KINHT) + net("nen", CAN, 1, AN) + net("vanh", /data-part="vanh".*? d="(.*?)"/.exec(V.ve(1))[1], 1, AN) + mang("sao", SAOT, 2),
    "fill-duo": khoet(HO + den("catd", CATD) + den("vat", VAT), mang("kinh", MAT, 2, 'opacity=".4"'), "d") + mang("kinh", CAND) + mang("sao", SAOT),
  },
};
